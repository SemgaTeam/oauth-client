import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { deleteSession } from "@/lib/session-store";

export async function POST(): Promise<NextResponse> {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get("session_id")?.value;

  if (sessionId) {
    deleteSession(sessionId);
  }

  cookieStore.delete("session_id");

  return NextResponse.json({ ok: true });
}
