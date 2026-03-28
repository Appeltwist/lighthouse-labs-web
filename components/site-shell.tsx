import Link from "next/link";
import type { ReactNode } from "react";

import type { SiteConfig } from "@/lib/api";
import { isExternalHref, localizePath } from "@/lib/locale-path";

import { LocaleSwitch } from "./locale-switch";


type SiteShellProps = {
  children: ReactNode;
  locale: string;
  siteConfig: SiteConfig | null;
};


function renderHref(locale: string, href: string) {
  return isExternalHref(href) ? href : localizePath(locale, href);
}


export function SiteShell({ children, locale, siteConfig }: SiteShellProps) {
  const isFr = locale.startsWith("fr");
  const siteName = siteConfig?.brand.siteName ?? siteConfig?.site.name ?? "Lighthouse Labs";
  const navItems = siteConfig?.nav ?? [];
  const footerColumns = siteConfig?.footer.columns ?? [];
  const socials = siteConfig?.footer.socials ?? [];
  const announcement = siteConfig?.announcement;
  const contact = siteConfig?.contact;

  return (
    <>
      {announcement?.text ? (
        <div className="site-announcement">
          <div className="site-announcement__inner">
            <span>{announcement.text}</span>
            {announcement.linkUrl && announcement.linkLabel ? (
              <Link className="site-announcement__link" href={renderHref(locale, announcement.linkUrl)}>
                {announcement.linkLabel}
              </Link>
            ) : null}
          </div>
        </div>
      ) : null}
      <div className="site-frame">
        <header className="site-header">
          <Link className="site-brand" href={localizePath(locale, "/")}>
            {siteConfig?.brand.logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img alt={siteName} className="site-brand__logo" src={siteConfig.brand.logoUrl} />
            ) : (
              <span className="site-brand__mark">LL</span>
            )}
            <span className="site-brand__wordmark">{siteName}</span>
          </Link>
          <div className="site-header__actions">
            <nav aria-label="Primary" className="site-nav">
              {navItems.map((item) => (
                <Link
                  className="site-nav__link"
                  href={renderHref(locale, item.href)}
                  key={`${item.label}-${item.href}`}
                  rel={item.openInNewTab ? "noreferrer" : undefined}
                  target={item.openInNewTab ? "_blank" : undefined}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <LocaleSwitch currentLocale={locale} locales={siteConfig?.locales ?? []} />
          </div>
        </header>
        <main className="site-main">{children}</main>
        <footer className="site-footer">
          <div className="site-footer__top">
            <div className="site-footer__brand">
              <p className="eyebrow">Lighthouse Labs</p>
              <h2>
                {isFr
                  ? "Production, espaces et projets de cinema."
                  : "Production, spaces, and cinema projects."}
              </h2>
              {contact?.address ? <p>{contact.address}</p> : null}
              <div className="site-footer__contact">
                {contact?.email ? <a href={`mailto:${contact.email}`}>{contact.email}</a> : null}
                {contact?.phone ? <a href={`tel:${contact.phone}`}>{contact.phone}</a> : null}
                {contact?.googleMapsLink ? (
                  <Link href={contact.googleMapsLink} rel="noreferrer" target="_blank">
                    {isFr ? "Ouvrir la carte" : "Open map"}
                  </Link>
                ) : null}
              </div>
            </div>
            <div className="site-footer__groups">
              {footerColumns.map((column) => (
                <section className="site-footer__group" key={column.title}>
                  <h3>{column.title}</h3>
                  <ul>
                    {column.links.map((link) => (
                      <li key={`${column.title}-${link.label}-${link.href}`}>
                        <Link
                          href={renderHref(locale, link.href)}
                          rel={link.openInNewTab ? "noreferrer" : undefined}
                          target={link.openInNewTab ? "_blank" : undefined}
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
              {socials.length ? (
                <section className="site-footer__group">
                  <h3>{isFr ? "Ailleurs" : "Elsewhere"}</h3>
                  <ul>
                    {socials.map((link) => (
                      <li key={`${link.label}-${link.href}`}>
                        <Link
                          href={link.href}
                          rel={link.openInNewTab ? "noreferrer" : undefined}
                          target={link.openInNewTab ? "_blank" : undefined}
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
