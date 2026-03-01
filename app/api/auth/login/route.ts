import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { buildAuthorizeUrl, createState } from "@/lib/oauth";

export async function GET(): Promise<NextResponse> {
  const state = createState();
  const cookieStore = await cookies();

  cookieStore.set("oauth_state", state, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 600,
    path: "/"
  });

  return NextResponse.redirect(buildAuthorizeUrl(state));
}
