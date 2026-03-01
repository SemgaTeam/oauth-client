import { SsoLogin } from "@/components/sso-login";

export default function HomePage(): React.JSX.Element {
  return (
    <main>
      <section className="card">
        <h1>OAuth2 Confidential Client</h1>
        <p>
          Клиент использует серверные эндпоинты Next.js для безопасного обмена
          authorization code на токены через client secret.
        </p>
        <SsoLogin />
      </section>
    </main>
  );
}
