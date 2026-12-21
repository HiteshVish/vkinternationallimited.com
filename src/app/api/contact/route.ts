import { NextResponse } from "next/server";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const zh = request.headers.get("accept-language")?.includes("zh-HK") ?? false;
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: zh ? "提交資料格式無效。" : "Invalid JSON." }, { status: 400 });
  }

  const data = body as { name?: unknown; email?: unknown; message?: unknown };
  const name = typeof data.name === "string" ? data.name.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const message = typeof data.message === "string" ? data.message.trim() : "";

  const errors: Record<string, string> = {};
  if (name.length < 2 || name.length > 80) errors.name = zh ? "請輸入姓名（2 至 80 個字元）。" : "Enter your name (2–80 characters).";
  if (!emailPattern.test(email) || email.length > 120) errors.email = zh ? "請輸入有效的電郵地址。" : "Enter a valid email address.";
  if (message.length < 10 || message.length > 2000) errors.message = zh ? "訊息須為 10 至 2000 個字元。" : "Message must be 10–2000 characters.";

  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }

  // TODO: send via the email provider (name, email, message) to support@vkinternationallimited.com
  return NextResponse.json({ ok: true });
}
