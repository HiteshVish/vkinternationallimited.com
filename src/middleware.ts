import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const headers = new Headers(request.headers);
  if (request.nextUrl.pathname === "/zh-hk" || request.nextUrl.pathname.startsWith("/zh-hk/")) {
    headers.set("x-locale", "zh-HK");
  }
  return NextResponse.next({ request: { headers } });
}

export const config = { matcher: ["/((?!_next|api|images|.*\\..*).*)"] };
