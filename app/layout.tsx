import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";

import { SiteShell } from "@/components/site-shell";
import { fetchSiteConfig } from "@/lib/api";
import { getRequestLocale } from "@/lib/get-locale";
import { resolveHostname } from "@/lib/server-hostname";

import "./globals.css";


export const metadata: Metadata = {
  title: "Lighthouse Labs",
  description: "CMS-driven starter for cinema studios and film projects.",
};


export default async function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const hostname = await resolveHostname();
  const locale = await getRequestLocale("en");
  const siteConfig = await fetchSiteConfig(hostname, locale).catch(() => null);

  const themeStyle: CSSProperties | undefined = siteConfig
    ? {
        ["--color-primary" as string]: siteConfig.brand.colorPrimary,
        ["--color-secondary" as string]: siteConfig.brand.colorSecondary,
        ["--color-accent" as string]: siteConfig.brand.colorAccent,
        ["--color-background" as string]: siteConfig.brand.backgroundColor,
        ["--font-display" as string]: siteConfig.brand.fontFamily,
      }
    : undefined;

  return (
    <html lang={locale}>
      <body style={themeStyle}>
        <SiteShell locale={locale} siteConfig={siteConfig}>
          {children}
        </SiteShell>
      </body>
    </html>
  );
}
