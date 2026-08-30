import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { SESSION_COOKIE } from "@/lib/server/session";

// FR-AUTH mandatory-signin decision: sign-in is required before checkout
// and before any /account route (the product owner overrode the BRD's
// guest-checkout default — see README "Section 6 decisions"). OTP-only,
// no password, to minimise the friction that requirement otherwise costs.
const PUBLIC_ACCOUNT_PATHS = ["/account/login"];

export function proxy(request: NextRequest) {
  if (PUBLIC_ACCOUNT_PATHS.includes(request.nextUrl.pathname)) return NextResponse.next();

  const hasSession = request.cookies.has(SESSION_COOKIE);
  if (hasSession) return NextResponse.next();

  const url = new URL("/account/login", request.url);
  url.searchParams.set("next", request.nextUrl.pathname + request.nextUrl.search);
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/checkout", "/checkout/:path*", "/account", "/account/:path*"],
};
