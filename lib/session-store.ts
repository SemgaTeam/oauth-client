import crypto from "node:crypto";

export type SessionData = {
  accessToken: string;
  refreshToken?: string;
  idToken?: string;
  expiresAt?: number;
  userInfo?: Record<string, unknown> | null;
};

const sessionStore = new Map<string, SessionData>();

export function createSession(data: SessionData): string {
  const id = crypto.randomBytes(24).toString("base64url");
  sessionStore.set(id, data);
  return id;
}

export function getSession(id: string): SessionData | undefined {
  return sessionStore.get(id);
}

export function deleteSession(id: string): void {
  sessionStore.delete(id);
}
