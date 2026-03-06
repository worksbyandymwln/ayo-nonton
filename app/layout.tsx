import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "Ayo Nonton",
  description: "Platform screening alternatif untuk film indie"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}

