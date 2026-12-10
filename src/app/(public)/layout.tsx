import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FindMe",
  description:
    "FindMe is a personal, non-commercial project developed to bring all of my social media profiles together in one place, making it easier for people to find and connect with me.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-br">
      <body>{children}</body>
    </html>
  );
}
