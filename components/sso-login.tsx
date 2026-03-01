"use client";

import { useEffect, useState } from "react";

type AuthState = {
  authenticated: boolean;
  user?: Record<string, unknown> | null;
  expiresAt?: number | null;
};

export function SsoLogin(): React.JSX.Element {
  const [loading, setLoading] = useState(true);
  const [auth, setAuth] = useState<AuthState>({ authenticated: false });

  useEffect(() => {
    async function fetchMe(): Promise<void> {
      try {
        const response = await fetch("/api/auth/me", { cache: "no-store" });

        if (!response.ok) {
          setAuth({ authenticated: false });
          return;
        }

        const data = (await response.json()) as AuthState;
        setAuth(data);
      } finally {
        setLoading(false);
      }
    }

    void fetchMe();
  }, []);

  async function logout(): Promise<void> {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.reload();
  }

  if (loading) {
    return <p>Проверка сессии...</p>;
  }

  if (!auth.authenticated) {
    return (
      <div>
        <p>Вы не авторизованы.</p>
        <button
          className="btn-primary"
          onClick={() => {
            window.location.href = "/api/auth/login";
          }}
        >
          Войти через SSO
        </button>
      </div>
    );
  }

  return (
    <div>
      <p>Вы успешно авторизованы через SSO.</p>
      <button className="btn-secondary" onClick={() => void logout()}>
        Выйти
      </button>
      <div className="status">
        <strong>Профиль:</strong>
        <pre>{JSON.stringify(auth.user ?? {}, null, 2)}</pre>
        <strong>Истекает:</strong>
        <div>{auth.expiresAt ? new Date(auth.expiresAt).toISOString() : "n/a"}</div>
      </div>
    </div>
  );
}
