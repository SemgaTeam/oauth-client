import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OAuth2 SSO Client",
  description: "Confidential OAuth2 client built with Next.js"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>): React.JSX.Element {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
