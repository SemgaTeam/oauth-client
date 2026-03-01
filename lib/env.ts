type RequiredKey =
  | "OAUTH_CLIENT_ID"
  | "OAUTH_CLIENT_SECRET"
  | "OAUTH_AUTHORIZE_URL"
  | "OAUTH_TOKEN_URL"
  | "OAUTH_REDIRECT_URI";

function readEnv(name: string): string | undefined {
  const value = process.env[name];
  if (!value || value.trim().length === 0) {
    return undefined;
  }
  return value;
}

function getRequired(key: RequiredKey): string {
  const value = readEnv(key);
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

export type OauthConfig = {
  clientId: string;
  clientSecret: string;
  authorizeUrl: string;
  tokenUrl: string;
  redirectUri: string;
  scope: string;
  userInfoUrl?: string;
  appUrl: string;
};

export function getOauthConfig(): OauthConfig {
  return {
    clientId: getRequired("OAUTH_CLIENT_ID"),
    clientSecret: getRequired("OAUTH_CLIENT_SECRET"),
    authorizeUrl: getRequired("OAUTH_AUTHORIZE_URL"),
    tokenUrl: getRequired("OAUTH_TOKEN_URL"),
    redirectUri: getRequired("OAUTH_REDIRECT_URI"),
    scope: readEnv("OAUTH_SCOPE") ?? "openid profile email",
    userInfoUrl: readEnv("OAUTH_USERINFO_URL"),
    appUrl: readEnv("APP_URL") ?? "http://localhost:3000"
  };
}
