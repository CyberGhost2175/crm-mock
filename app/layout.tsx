import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CRM Design Request",
  description: "CRM dashboard app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
