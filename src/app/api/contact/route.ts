import { NextResponse } from "next/server";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON." }, { status: 400 });
  }

  const data = body as { name?: unknown; email?: unknown; message?: unknown };
  const name = typeof data.name === "string" ? data.name.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const message = typeof data.message === "string" ? data.message.trim() : "";

  const errors: Record<string, string> = {};
  if (name.length < 2 || name.length > 80) errors.name = "Enter your name (2–80 characters).";
  if (!emailPattern.test(email) || email.length > 120) errors.email = "Enter a valid email address.";
  if (message.length < 10 || message.length > 2000) errors.message = "Message must be 10–2000 characters.";

  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }

  // TODO: send via the email provider (name, email, message) to support@vkinternationallimited.com
  return NextResponse.json({ ok: true });
}
