import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { getSession } from "@/lib/session-store";

export async function GET(): Promise<NextResponse> {
  const sessionId = (await cookies()).get("session_id")?.value;

  if (!sessionId) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }

  const session = getSession(sessionId);

  if (!session) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }

  return NextResponse.json({
    authenticated: true,
    user: session.userInfo ?? null,
    expiresAt: session.expiresAt ?? null
  });
}
