import Link from "next/link";

import type { NarrativePagePayload } from "@/lib/api";
import { localizePath } from "@/lib/locale-path";

import { SectionBlocks } from "./section-blocks";


export function NarrativePageView({
  page,
  locale,
  fallbackTitle,
}: {
  page: NarrativePagePayload | null;
  locale: string;
  fallbackTitle: string;
}) {
  if (!page) {
    return (
      <section className="hero hero--fallback">
        <div className="hero__copy">
          <p className="hero__eyebrow">Lighthouse Labs</p>
          <h1>{fallbackTitle}</h1>
          <p>This page will appear here as soon as the backend content is available.</p>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="hero hero--narrative">
        <div className="hero__copy">
          {page.subtitle ? <p className="hero__eyebrow">{page.subtitle}</p> : null}
          <h1>{page.hero.title || page.title}</h1>
          {page.hero.body ? <div className="hero__body" dangerouslySetInnerHTML={{ __html: page.hero.body }} /> : null}
          {page.primaryCta?.url && page.primaryCta?.label ? (
            <div className="hero__actions">
              <Link className="primary-link" href={localizePath(locale, page.primaryCta.url)}>
                {page.primaryCta.label}
              </Link>
            </div>
          ) : null}
        </div>
        <div className="hero__media">
          {page.hero.image?.url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img alt={page.hero.image.title ?? ""} className="hero__image" src={page.hero.image.url} />
          ) : (
            <div className="hero__placeholder">
              <span>{page.routeKey}</span>
              <strong>{page.title}</strong>
            </div>
          )}
        </div>
      </section>

      <SectionBlocks locale={locale} sections={page.sections} />
    </>
  );
}
