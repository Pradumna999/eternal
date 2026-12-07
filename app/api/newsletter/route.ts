import { NextResponse } from "next/server";
import { z } from "zod";

const bodySchema = z.object({
  email: z.email(),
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
      { message: "That email address does not look complete." },
      { status: 400 },
    );
  }

  // Honeypot: accept silently so a bot learns nothing.
  if (parsed.data.website && parsed.data.website.length > 0) {
    return NextResponse.json({ message: "You are on the list." });
  }

  const endpoint = process.env.NEWSLETTER_ENDPOINT?.trim();
  if (!endpoint) {
    return NextResponse.json(
      {
        message:
          "The newsletter is not connected yet. Set NEWSLETTER_ENDPOINT in the environment and this form will start working.",
      },
      { status: 503 },
    );
  }

  try {
    const upstream = await fetch(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: parsed.data.email, source: "eternal-labs-site" }),
      cache: "no-store",
    });

    if (!upstream.ok) {
      return NextResponse.json(
        {
          message: `The mailing list service refused the signup (HTTP ${upstream.status}). Try again later.`,
        },
        { status: 502 },
      );
    }

    return NextResponse.json({
      message: "You are on the list. You will hear from us when there is something real to share.",
    });
  } catch {
    return NextResponse.json(
      { message: "The mailing list service could not be reached. Try again in a moment." },
      { status: 502 },
    );
  }
}
