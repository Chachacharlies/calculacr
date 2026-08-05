import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";

export const metadata: Metadata = {
  metadataBase: new URL("https://calculacr.com"),
  title: {
    default: "CalculaCR — Calculadoras de trámites y cargas sociales de Costa Rica",
    template: "%s",
  },
  description:
    "Calculadoras gratuitas de cargas sociales y trámites de Costa Rica: CCSS para trabajador independiente y más.",
  openGraph: {
    type: "website",
    locale: "es_CR",
    siteName: "CalculaCR",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-CR" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-zinc-50">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
