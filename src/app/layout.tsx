import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mesa & Mapa | Turismo Gastronómico en Lima",
  description:
    "Descubre la riqueza culinaria del Perú con Mesa & Mapa. Tours gastronómicos únicos en Lima, experiencias auténticas y sabores inolvidables.",
  keywords: [
    "turismo gastronómico",
    "Lima",
    "Perú",
    "food tours",
    "gastronomía peruana",
    "ceviche",
    "tours culinarios",
  ],
  openGraph: {
    title: "Mesa & Mapa | Turismo Gastronómico en Lima",
    description:
      "Descubre la riqueza culinaria del Perú con experiencias gastronómicas únicas en Lima.",
    locale: "es_PE",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
