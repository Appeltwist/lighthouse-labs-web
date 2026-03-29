import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import { Oswald } from "next/font/google";

import { SiteShell } from "@/components/site-shell";
import { fetchSiteConfig } from "@/lib/api";
import { getRequestLocale } from "@/lib/get-locale";
import { resolveHostname } from "@/lib/server-hostname";

import "./globals.css";

const headerFont = Oswald({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-header",
  display: "swap",
});


export const metadata: Metadata = {
  title: "Lighthouse Labs",
  description: "Production spaces, curated projects, and cinema collaborations at Lighthouse Labs.",
};


export default async function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const hostname = await resolveHostname();
  const locale = await getRequestLocale("fr");
  const siteConfig = await fetchSiteConfig(hostname, locale).catch(() => null);

  const themeStyle: CSSProperties | undefined = siteConfig
    ? {
        ["--color-primary" as string]: siteConfig.brand.primaryColor,
        ["--color-secondary" as string]: siteConfig.brand.secondaryColor,
      }
    : undefined;

  return (
    <html lang={locale}>
      <body className={headerFont.variable} style={themeStyle}>
        <SiteShell locale={locale} siteConfig={siteConfig}>
          {children}
        </SiteShell>
      </body>
    </html>
  );
}
