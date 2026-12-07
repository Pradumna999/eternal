import { NextResponse } from "next/server";
import { z } from "zod";

const bodySchema = z.object({
  name: z.string().trim().min(2).max(200),
  email: z.email(),
  interest: z.enum(["join", "collaborate", "partner", "other"]),
  message: z.string().trim().min(10).max(6000),
  website: z.string().optional(),
});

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
    return NextResponse.json({ message: "Your message is on its way." });
  }

  const endpoint = process.env.CONTACT_ENDPOINT?.trim();
  if (!endpoint) {
    return NextResponse.json(
      {
        message:
          "The contact form is not connected yet. Set CONTACT_ENDPOINT in the environment and it will start delivering messages.",
      },
      { status: 503 },
    );
  }

  try {
    const upstream = await fetch(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        name: parsed.data.name,
        email: parsed.data.email,
        interest: parsed.data.interest,
        message: parsed.data.message,
        source: "eternal-labs-site",
      }),
      cache: "no-store",
    });

    if (!upstream.ok) {
      return NextResponse.json(
        {
          message: `The message service refused the request (HTTP ${upstream.status}). Try again later, or write to the address on the contact page.`,
        },
        { status: 502 },
      );
    }

    return NextResponse.json({
      message: "Your message is on its way. Someone will read it, and you will get a reply.",
    });
  } catch {
    return NextResponse.json(
      { message: "The message service could not be reached. Try again in a moment." },
      { status: 502 },
    );
  }
}
