import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Stage } from "@/components/Stage";
import "./globals.css";

const display = localFont({
  src: "./fonts/special-gothic-expanded-one.woff2",
  weight: "400",
  variable: "--font-display",
  fallback: ["Arial Black", "Helvetica Neue", "sans-serif"],
});

const text = localFont({
  src: "./fonts/special-gothic.woff2",
  weight: "400 700",
  variable: "--font-text",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
  declarations: [{ prop: "font-stretch", value: "75% 100%" }],
});

export const metadata: Metadata = {
  title: "AuditCEO – Audit e-commerce par analyse du dirigeant",
  description:
    "Évaluez la crédibilité d'un e-commerce à partir de son dirigeant : six critères, un score de confiance sur 100 et des recommandations.",
};

export const viewport: Viewport = {
  themeColor: "#ff4a1c",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${display.variable} ${text.variable}`} suppressHydrationWarning>
      <body>
        <a href="#contenu" className="skip">Aller au contenu</a>
        <Navbar />
        <Stage />
        <main id="contenu">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
