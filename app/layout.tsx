import type { Metadata } from "next";
import "./page.module.css";

export const metadata: Metadata = {
  title: "Fernanda Bordados",
  description: "Página do bordados que faço por encomenda.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <body>
        {children}
      </body>
    </html>
  );
}
