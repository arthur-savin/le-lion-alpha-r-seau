import type { Metadata } from "next";
import { Archivo, Archivo_Black } from "next/font/google";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SITE } from "@/lib/constants";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const archivoBlack = Archivo_Black({
  variable: "--font-archivo-black",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE.name} | Électricité, Télécoms & Sécurité`,
    template: `%s | ${SITE.shortName}`,
  },
  description:
    "Le Lion Alpha Réseau BTP — électricité générale, télécoms/réseaux et sécurité à Saint-Priest, intervention sur Lyon et sa périphérie.",
  icons: {
    icon: "/logo-vertical.png",
    apple: "/logo-vertical.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${archivo.variable} ${archivoBlack.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
