import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { getOauthConfig } from "@/lib/env";
import { exchangeCodeForToken, fetchUserInfo } from "@/lib/oauth";
import { createSession } from "@/lib/session-store";

export async function GET(request: NextRequest): Promise<NextResponse> {
  const oauthConfig = getOauthConfig();
  const cookieStore = await cookies();
  const stateCookie = cookieStore.get("oauth_state")?.value;

  const code = request.nextUrl.searchParams.get("code");
  const state = request.nextUrl.searchParams.get("state");
  const error = request.nextUrl.searchParams.get("error");

  cookieStore.delete("oauth_state");

  if (error) {
    return NextResponse.redirect(`${oauthConfig.appUrl}/?error=${encodeURIComponent(error)}`);
  }

  if (!code || !state || !stateCookie || state !== stateCookie) {
    return NextResponse.redirect(`${oauthConfig.appUrl}/?error=invalid_state_or_code`);
  }

  try {
    const tokens = await exchangeCodeForToken(code);
    const userInfo = await fetchUserInfo(tokens.access_token);

    const sessionId = createSession({
      accessToken: tokens.access_token,
      refreshToken: tokens.refresh_token,
      idToken: tokens.id_token,
      expiresAt: tokens.expires_in ? Date.now() + tokens.expires_in * 1000 : undefined,
      userInfo
    });

    const response = NextResponse.redirect(oauthConfig.appUrl);
    response.cookies.set("session_id", sessionId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/"
    });

    return response;
  } catch {
    return NextResponse.redirect(`${oauthConfig.appUrl}/?error=token_exchange_failed`);
  }
}
