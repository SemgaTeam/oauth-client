import crypto from "node:crypto";
import { getOauthConfig } from "@/lib/env";

export type TokenResponse = {
  access_token: string;
  token_type?: string;
  expires_in?: number;
  refresh_token?: string;
  id_token?: string;
  scope?: string;
};

export function createState(): string {
  return crypto.randomBytes(24).toString("base64url");
}

export function buildAuthorizeUrl(state: string): string {
  const oauthConfig = getOauthConfig();
  const url = new URL(oauthConfig.authorizeUrl);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("client_id", oauthConfig.clientId);
  url.searchParams.set("redirect_uri", oauthConfig.redirectUri);
  url.searchParams.set("scope", oauthConfig.scope);
  url.searchParams.set("state", state);
  return url.toString();
}

export async function exchangeCodeForToken(code: string): Promise<TokenResponse> {
  const oauthConfig = getOauthConfig();
  const body = new URLSearchParams({
    grant_type: "authorization_code",
    code,
    redirect_uri: oauthConfig.redirectUri,
    client_id: oauthConfig.clientId,
    client_secret: oauthConfig.clientSecret
  });

  const response = await fetch(oauthConfig.tokenUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: body.toString(),
    cache: "no-store"
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Token exchange failed (${response.status}): ${errorText}`);
  }

  return (await response.json()) as TokenResponse;
}

export async function fetchUserInfo(accessToken: string): Promise<Record<string, unknown> | null> {
  const oauthConfig = getOauthConfig();
  if (!oauthConfig.userInfoUrl) {
    return null;
  }

  const response = await fetch(oauthConfig.userInfoUrl, {
    headers: {
      Authorization: `Bearer ${accessToken}`
    },
    cache: "no-store"
  });

  if (!response.ok) {
    return null;
  }

  return (await response.json()) as Record<string, unknown>;
}
