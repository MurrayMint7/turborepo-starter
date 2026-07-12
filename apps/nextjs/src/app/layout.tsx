import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Turborepo Starter",
  description: "A production-minded starter for TypeScript SaaS apps.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
