import { NextResponse } from "next/server";
import { verifyOtp } from "@/lib/server/otp-store";
import { createSession } from "@/lib/server/session";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const identifier = typeof body?.identifier === "string" ? body.identifier.trim() : "";
  const code = typeof body?.code === "string" ? body.code.trim() : "";
  const name = typeof body?.name === "string" ? body.name.trim() : undefined;

  if (!identifier || !code) {
    return NextResponse.json({ ok: false, message: "Missing identifier or code." }, { status: 400 });
  }

  const result = verifyOtp(identifier, code);
  if (!result.ok) {
    const messages: Record<string, string> = {
      expired: "That code has expired. Request a new one.",
      locked: `Too many attempts. Try again in ${Math.ceil((result.retryAfterSeconds ?? 0) / 60)} minutes.`,
      incorrect: `Incorrect code. ${result.attemptsRemaining} attempt${result.attemptsRemaining === 1 ? "" : "s"} remaining.`,
      not_found: "Request a new code first.",
    };
    return NextResponse.json({ ok: false, message: messages[result.reason] }, { status: 400 });
  }

  const method = identifier.includes("@") ? "email_otp" : "phone_otp";
  await createSession({ identifier, method, name, createdAt: Date.now() });

  return NextResponse.json({ ok: true, identifier, method });
}
