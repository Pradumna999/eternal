import { NextResponse } from "next/server";
import { z } from "zod";

const MAX_RESUME_BYTES = 4 * 1024 * 1024;

const optionalUrl = z
  .string()
  .trim()
  .refine(
    (value) => value.length === 0 || /^https?:\/\/[^\s/$.?#].[^\s]*$/i.test(value),
    "Must be a valid URL starting with http:// or https://",
  );

const bodySchema = z
  .object({
    name: z.string().trim().min(2).max(200),
    email: z.email(),
    age: z.coerce.number().int().min(13).max(100),
    gender: z.enum(["Man", "Woman"]),
    country: z.string().trim().min(2).max(120),
    nationality: z.string().trim().min(2).max(120),
    atWarCountry: z.enum(["yes", "no"]),
    domains: z.array(z.string().trim().min(1)).min(1).max(10),
    role: z.string().trim().min(2).max(200),
    affiliationType: z.enum(["student", "independent"]),
    institutionName: z.string().trim().max(240).optional().default(""),
    institutionLocation: z.string().trim().max(200).optional().default(""),
    major: z.string().trim().max(200).optional().default(""),
    graduationYear: z.string().trim().max(10).optional().default(""),
    skills: z.string().trim().min(8).max(4000),
    introduction: z.string().trim().min(20).max(6000),
    hobbies: z.string().trim().min(3).max(2000),
    funFact: z.string().trim().min(3).max(2000),
    phone: z.string().trim().max(40).optional().default(""),
    linkedin: optionalUrl.optional().default(""),
    github: optionalUrl.optional().default(""),
    website: z.string().optional().default(""),
  })
  .superRefine((data, ctx) => {
    if (data.affiliationType === "student") {
      if (data.institutionName.length < 2) {
        ctx.addIssue({
          code: "custom",
          path: ["institutionName"],
          message: "Institution name is required for students.",
        });
      }
      if (data.institutionLocation.length < 2) {
        ctx.addIssue({
          code: "custom",
          path: ["institutionLocation"],
          message: "Institution location is required for students.",
        });
      }
      if (data.major.length < 2) {
        ctx.addIssue({
          code: "custom",
          path: ["major"],
          message: "Major is required for students.",
        });
      }
      if (!/^\d{4}$/.test(data.graduationYear)) {
        ctx.addIssue({
          code: "custom",
          path: ["graduationYear"],
          message: "Graduation year must be 4 digits.",
        });
      }
    }
  });

/** The inbox that receives all applications and introductions. */
const defaultTo = "eternal.labs.official@gmail.com";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function extractAddress(value: string): string {
  const match = value.match(/<([^>]+)>/);
  return (match?.[1] ?? value).trim();
}

function sanitizeFilename(name: string): string {
  const base = name.replace(/[^a-zA-Z0-9._-]/g, "_").replace(/_{2,}/g, "_");
  return base.slice(0, 120) || "resume";
}

function validateResumeSignature(filename: string, bytes: Uint8Array): "pdf" | "docx" | null {
  const lower = filename.toLowerCase();
  if (lower.endsWith(".pdf")) {
    const isPdf =
      bytes.length >= 4 &&
      bytes[0] === 0x25 &&
      bytes[1] === 0x50 &&
      bytes[2] === 0x44 &&
      bytes[3] === 0x46;
    return isPdf ? "pdf" : null;
  }
  if (lower.endsWith(".docx")) {
    const isZip = bytes.length >= 2 && bytes[0] === 0x50 && bytes[1] === 0x4b;
    return isZip ? "docx" : null;
  }
  return null;
}

export async function POST(request: Request) {
  let rawFields: Record<string, unknown>;
  let uploadedResume: File | null = null;

  const contentType = request.headers.get("content-type") ?? "";
  try {
    if (contentType.includes("multipart/form-data")) {
      const form = await request.formData();
      const domainsRaw = String(form.get("domains") ?? "[]");
      let parsedDomains: unknown = [];
      try {
        parsedDomains = JSON.parse(domainsRaw);
      } catch {
        parsedDomains = domainsRaw
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean);
      }

      const fileEntry = form.get("resume");
      if (fileEntry instanceof File && fileEntry.size > 0) {
        uploadedResume = fileEntry;
      }

      rawFields = {
        name: String(form.get("name") ?? ""),
        email: String(form.get("email") ?? ""),
        age: String(form.get("age") ?? ""),
        gender: String(form.get("gender") ?? ""),
        country: String(form.get("country") ?? ""),
        nationality: String(form.get("nationality") ?? ""),
        atWarCountry: String(form.get("atWarCountry") ?? ""),
        domains: parsedDomains,
        role: String(form.get("role") ?? ""),
        affiliationType: String(form.get("affiliationType") ?? ""),
        institutionName: String(form.get("institutionName") ?? ""),
        institutionLocation: String(form.get("institutionLocation") ?? ""),
        major: String(form.get("major") ?? ""),
        graduationYear: String(form.get("graduationYear") ?? ""),
        skills: String(form.get("skills") ?? ""),
        introduction: String(form.get("introduction") ?? ""),
        hobbies: String(form.get("hobbies") ?? ""),
        funFact: String(form.get("funFact") ?? ""),
        phone: String(form.get("phone") ?? ""),
        linkedin: String(form.get("linkedin") ?? ""),
        github: String(form.get("github") ?? ""),
        website: String(form.get("website") ?? ""),
      };
    } else {
      const json = (await request.json()) as Record<string, unknown>;
      rawFields = json;
    }
  } catch {
    return NextResponse.json({ message: "That request could not be read." }, { status: 400 });
  }

  const parsed = bodySchema.safeParse(rawFields);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      {
        message: firstIssue?.message
          ? `Please check the form: ${firstIssue.message}`
          : "Some required fields are missing or incomplete. Please review the form and try again.",
      },
      { status: 400 },
    );
  }

  if (parsed.data.website && parsed.data.website.length > 0) {
    return NextResponse.json({ message: "Your introduction is on its way." });
  }

  let attachments: { filename: string; content: string; content_type?: string }[] = [];
  if (uploadedResume) {
    if (uploadedResume.size > MAX_RESUME_BYTES) {
      return NextResponse.json(
        { message: "Resume upload must be 4 MB or smaller." },
        { status: 400 },
      );
    }

    const buffer = Buffer.from(await uploadedResume.arrayBuffer());
    const kind = validateResumeSignature(uploadedResume.name, buffer);
    if (!kind) {
      return NextResponse.json(
        { message: "Invalid resume file. Please upload a genuine PDF (.pdf) or DOCX (.docx) file." },
        { status: 400 },
      );
    }

    attachments = [
      {
        filename: sanitizeFilename(uploadedResume.name),
        content: buffer.toString("base64"),
        content_type:
          kind === "pdf"
            ? "application/pdf"
            : "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      },
    ];
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim() || defaultTo;
  const configuredFrom = process.env.CONTACT_FROM_EMAIL?.trim() || "Eternal Labs <onboarding@resend.dev>";

  if (!apiKey) {
    return NextResponse.json(
      {
        message: `Email delivery is not activated yet (RESEND_API_KEY is missing in this environment). Add RESEND_API_KEY in Vercel to enable one-click delivery to ${to}, or use the mail link below.`,
      },
      { status: 503 },
    );
  }

  const d = parsed.data;
  const safeSenderName = d.name.replace(/[\r\n<>"]/g, " ").trim() || "Eternal Labs Applicant";
  const fromAddress = extractAddress(configuredFrom);
  const from = `"${safeSenderName} via Eternal Labs" <${fromAddress}>`;

  const subject = `[Eternal Labs] ${d.role} — ${d.name} (${d.country})`.replace(/[\r\n]+/g, " ").slice(0, 180);

  const academicSummaryText =
    d.affiliationType === "student"
      ? [
          `Status: Student / In School, College, or University`,
          `Institution: ${d.institutionName}`,
          `Institution Location: ${d.institutionLocation}`,
          `Major: ${d.major}`,
          `Graduation Year: ${d.graduationYear}`,
        ].join("\n")
      : "Status: Independent (not currently in school, college, or university)";

  const text = [
    "NEW TALENT APPLICATION & INTRODUCTION — ETERNAL LABS",
    "",
    `From: ${d.name} <${d.email}>`,
    `Role Requested: ${d.role}`,
    `Domains: ${d.domains.join(", ")}`,
    "",
    "--- IDENTITY & LOCATION ---",
    `Name: ${d.name}`,
    `Email: ${d.email}`,
    `Age: ${d.age}`,
    `Gender: ${d.gender}`,
    `Current Country: ${d.country}`,
    `Current Nationality: ${d.nationality}`,
    `Country Actively at War: ${d.atWarCountry.toUpperCase()} (Note: situational awareness only, unrelated to recruitment)`,
    "",
    "--- BACKGROUND ---",
    academicSummaryText,
    "",
    "--- SKILLS ---",
    d.skills,
    "",
    "--- INTRODUCTION ---",
    d.introduction,
    "",
    "--- INTERESTS & HOBBIES ---",
    d.hobbies,
    "",
    "--- SOMETHING FUN ---",
    d.funFact,
    "",
    "--- OPTIONAL DETAILS ---",
    `Phone: ${d.phone || "Not provided"}`,
    `LinkedIn: ${d.linkedin || "Not provided"}`,
    `GitHub: ${d.github || "Not provided"}`,
    `Resume Attached: ${attachments[0]?.filename ?? "None uploaded"}`,
  ].join("\n");

  const row = (label: string, value: string) => `
    <tr>
      <td style="padding: 8px 12px 8px 0; vertical-align: top; color: #4b5563; font-size: 13px; width: 190px; border-bottom: 1px solid #e5e7eb;"><strong>${escapeHtml(label)}</strong></td>
      <td style="padding: 8px 0; vertical-align: top; color: #0e1428; font-size: 14px; border-bottom: 1px solid #e5e7eb; white-space: pre-wrap;">${value}</td>
    </tr>
  `;

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #0E1428; line-height: 1.6; max-width: 720px;">
      <p style="font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; color: #6b7280; margin: 0 0 8px;">
        Eternal Labs &middot; Talent Application &amp; Introduction
      </p>
      <h1 style="font-family: Georgia, 'Times New Roman', serif; font-size: 28px; font-weight: normal; margin: 0 0 6px;">
        ${escapeHtml(d.name)}
      </h1>
      <p style="margin: 0 0 24px; color: #374151; font-size: 15px;">
        From <a href="mailto:${escapeHtml(d.email)}" style="color: #1d4ed8;">${escapeHtml(d.email)}</a> &middot; Role: <strong>${escapeHtml(d.role)}</strong>
      </p>

      <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
        ${row("Domains", escapeHtml(d.domains.join(", ")))}
        ${row("Role", escapeHtml(d.role))}
        ${row("Age & Gender", `${escapeHtml(String(d.age))} &middot; ${escapeHtml(d.gender)}`)}
        ${row("Current Country", escapeHtml(d.country))}
        ${row("Current Nationality", escapeHtml(d.nationality))}
        ${row("Country Actively at War", `${escapeHtml(d.atWarCountry.toUpperCase())} (not used in recruitment)`)}
        ${
          d.affiliationType === "student"
            ? row(
                "Institution",
                `${escapeHtml(d.institutionName)} (${escapeHtml(d.institutionLocation)})\nMajor: ${escapeHtml(d.major)} · Class of ${escapeHtml(d.graduationYear)}`,
              )
            : row("Status", "Independent (not currently in school, college, or university)")
        }
        ${row("Phone", d.phone ? escapeHtml(d.phone) : "Not provided")}
        ${row(
          "LinkedIn",
          d.linkedin
            ? `<a href="${escapeHtml(d.linkedin)}" style="color: #1d4ed8;">${escapeHtml(d.linkedin)}</a>`
            : "Not provided",
        )}
        ${row(
          "GitHub",
          d.github
            ? `<a href="${escapeHtml(d.github)}" style="color: #1d4ed8;">${escapeHtml(d.github)}</a>`
            : "Not provided",
        )}
        ${row("Resume", attachments[0] ? escapeHtml(attachments[0].filename) + " (attached)" : "Not uploaded")}
      </table>

      <h2 style="font-size: 13px; text-transform: uppercase; letter-spacing: 0.08em; color: #4b5563; margin: 24px 0 6px;">Skills</h2>
      <p style="margin: 0 0 18px; white-space: pre-wrap;">${escapeHtml(d.skills)}</p>

      <h2 style="font-size: 13px; text-transform: uppercase; letter-spacing: 0.08em; color: #4b5563; margin: 24px 0 6px;">Introduction</h2>
      <p style="margin: 0 0 18px; white-space: pre-wrap;">${escapeHtml(d.introduction)}</p>

      <h2 style="font-size: 13px; text-transform: uppercase; letter-spacing: 0.08em; color: #4b5563; margin: 24px 0 6px;">Interests &amp; Hobbies</h2>
      <p style="margin: 0 0 18px; white-space: pre-wrap;">${escapeHtml(d.hobbies)}</p>

      <h2 style="font-size: 13px; text-transform: uppercase; letter-spacing: 0.08em; color: #4b5563; margin: 24px 0 6px;">Something Fun</h2>
      <p style="margin: 0 0 18px; white-space: pre-wrap;">${escapeHtml(d.funFact)}</p>

      <p style="font-size: 12px; color: #6b7280; margin-top: 32px; border-top: 1px solid #e5e7eb; padding-top: 16px;">
        Hit Reply to write directly to ${escapeHtml(d.name)} at ${escapeHtml(d.email)}.
      </p>
    </div>
  `;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        authorization: `Bearer ${apiKey}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: d.email,
        subject,
        text,
        html,
        ...(attachments.length > 0 ? { attachments } : {}),
      }),
      cache: "no-store",
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          message: `The email service refused the message (HTTP ${response.status}). Try again in a moment, or write directly to ${to}.`,
        },
        { status: 502 },
      );
    }

    return NextResponse.json({
      message: `Sent! Your full introduction${attachments.length > 0 ? " and resume" : ""} just went to Eternal Labs. We will reply directly to ${d.email}.`,
    });
  } catch {
    return NextResponse.json(
      {
        message: `The email service could not be reached. Try again in a moment, or write directly to ${to}.`,
      },
      { status: 502 },
    );
  }
}
