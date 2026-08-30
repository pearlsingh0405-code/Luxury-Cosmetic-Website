import { NextResponse } from "next/server";
import { requestOtp } from "@/lib/server/otp-store";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const identifier = typeof body?.identifier === "string" ? body.identifier.trim() : "";

  if (!identifier || identifier.length < 5) {
    return NextResponse.json({ ok: false, message: "Enter a valid email or phone number." }, { status: 400 });
  }

  const result = requestOtp(identifier);
  if (!result.ok) {
    return NextResponse.json(
      { ok: false, message: `Too many codes requested. Try again in ${Math.ceil(result.retryAfterSeconds / 60)} minutes.` },
      { status: 429 }
    );
  }

  // No real SMS/email provider is wired up (see lib/server/otp-store.ts).
  // The code is only ever returned outside production, standing in for the
  // message a customer would receive by SMS/email/WhatsApp.
  return NextResponse.json({
    ok: true,
    expiresInSeconds: result.expiresInSeconds,
    devCode: process.env.NODE_ENV === "production" ? undefined : result.devCode,
  });
}
