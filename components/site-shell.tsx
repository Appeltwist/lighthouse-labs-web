import Link from "next/link";
import type { ReactNode } from "react";

import type { SiteConfig } from "@/lib/api";
import { isExternalHref, localizePath } from "@/lib/locale-path";


type SiteShellProps = {
  children: ReactNode;
  locale: string;
  siteConfig: SiteConfig | null;
};


function renderHref(locale: string, href: string) {
  return isExternalHref(href) ? href : localizePath(locale, href);
}


export function SiteShell({ children, locale, siteConfig }: SiteShellProps) {
  const siteName = siteConfig?.site.name ?? "Lighthouse Labs";
  const navItems = siteConfig?.nav ?? [];
  const footer = siteConfig?.footer;
  const announcement = siteConfig?.announcement;

  return (
    <>
      {announcement?.body ? (
        <div className="site-announcement">
          <div className="site-announcement__inner">
            {announcement.label ? <span className="site-announcement__label">{announcement.label}</span> : null}
            <span>{announcement.body}</span>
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
            ) : null}
            <span className="site-brand__wordmark">{siteName}</span>
          </Link>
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
        </header>
        <main className="site-main">{children}</main>
        <footer className="site-footer">
          <div className="site-footer__top">
            <div className="site-footer__brand">
              <p className="site-footer__eyebrow">{siteName}</p>
              {footer?.contact.heading ? <h2>{footer.contact.heading}</h2> : null}
              {footer?.contact.body ? (
                <div dangerouslySetInnerHTML={{ __html: footer.contact.body }} />
              ) : (
                <p>A bilingual foundation for cinema studios and film projects.</p>
              )}
              {footer?.contact.email ? (
                <a className="site-footer__email" href={`mailto:${footer.contact.email}`}>
                  {footer.contact.email}
                </a>
              ) : null}
            </div>
            <div className="site-footer__groups">
              {footer?.groups.map((group) => (
                <section className="site-footer__group" key={group.title}>
                  <h3>{group.title}</h3>
                  <ul>
                    {group.links.map((link) => (
                      <li key={`${group.title}-${link.label}-${link.href}`}>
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
              {footer?.socials.length ? (
                <section className="site-footer__group">
                  <h3>Elsewhere</h3>
                  <ul>
                    {footer.socials.map((link) => (
                      <li key={`${link.label}-${link.url}`}>
                        <Link href={link.url} rel="noreferrer" target="_blank">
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
