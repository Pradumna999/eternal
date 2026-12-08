import { NextResponse } from "next/server";
import { z } from "zod";

const bodySchema = z.object({
  name: z.string().trim().min(2).max(200),
  email: z.email(),
  skills: z.string().trim().min(10).max(4000),
  introduction: z.string().trim().min(20).max(6000),
  funFact: z.string().trim().min(3).max(2000),
  website: z.string().optional(),
});

/** The inbox the form delivers to, unless the deployment overrides it. */
const defaultTo = "eternal.labs.official@gmail.com";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ message: "That request could not be read." }, { status: 400 });
  }

  const parsed = bodySchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Some fields are missing or too short. Check the form and try again." },
      { status: 400 },
    );
  }

  if (parsed.data.website && parsed.data.website.length > 0) {
    return NextResponse.json({ message: "Your introduction is on its way." });
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim() || defaultTo;
  const from = process.env.CONTACT_FROM_EMAIL?.trim() || "Eternal Labs <onboarding@resend.dev>";

  if (!apiKey) {
    return NextResponse.json(
      {
        message: `The form is not connected yet. Add RESEND_API_KEY to the environment, or write directly to ${to}.`,
      },
      { status: 503 },
    );
  }

  const { name, email, skills, introduction, funFact } = parsed.data;
  const subject = `Introduction from ${name.replace(/[\r\n]+/g, " ")}`.slice(0, 180);

  const text = [
    "New introduction from the Eternal Labs site.",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    "",
    "Skills",
    skills,
    "",
    "Introduction",
    introduction,
    "",
    "Something fun",
    funFact,
  ].join("\n");

  const html = `
    <div style="font-family: Georgia, 'Times New Roman', serif; color: #0E1428; line-height: 1.6; max-width: 640px;">
      <p style="font-family: Arial, sans-serif; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #6b7280; margin: 0 0 20px;">
        Eternal Labs &middot; New introduction
      </p>
      <h1 style="font-size: 24px; font-weight: normal; margin: 0 0 24px;">${escapeHtml(name)}</h1>
      <p style="margin: 0 0 4px;"><strong>Email</strong></p>
      <p style="margin: 0 0 24px;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
      <p style="margin: 0 0 4px;"><strong>Skills</strong></p>
      <p style="margin: 0 0 24px; white-space: pre-wrap;">${escapeHtml(skills)}</p>
      <p style="margin: 0 0 4px;"><strong>Introduction</strong></p>
      <p style="margin: 0 0 24px; white-space: pre-wrap;">${escapeHtml(introduction)}</p>
      <p style="margin: 0 0 4px;"><strong>Something fun</strong></p>
      <p style="margin: 0 0 24px; white-space: pre-wrap;">${escapeHtml(funFact)}</p>
      <p style="font-family: Arial, sans-serif; font-size: 12px; color: #6b7280; margin-top: 32px; border-top: 1px solid #e5e7eb; padding-top: 16px;">
        Sent from the contact form. Reply to this email to answer ${escapeHtml(name)} directly.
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
        reply_to: email,
        subject,
        text,
        html,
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
      message: "Your introduction is on its way. You will get a reply at the address you gave.",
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
