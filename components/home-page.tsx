import Link from "next/link";

import type { HomePayload } from "@/lib/api";
import { localizePath } from "@/lib/locale-path";

import { SectionBlocks } from "./section-blocks";


export function HomePageView({ home, locale }: { home: HomePayload | null; locale: string }) {
  if (!home) {
    return (
      <section className="hero hero--fallback">
        <div className="hero__copy">
          <p className="hero__eyebrow">Lighthouse Labs</p>
          <h1>The CMS connection is not available yet.</h1>
          <p>Start the backend, seed the site, and refresh to load the live Wagtail content.</p>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="hero">
        <div className="hero__copy">
          {home.hero.eyebrow ? <p className="hero__eyebrow">{home.hero.eyebrow}</p> : null}
          <h1>{home.hero.title || "Lighthouse Labs"}</h1>
          {home.hero.body ? <div className="hero__body" dangerouslySetInnerHTML={{ __html: home.hero.body }} /> : null}
          <div className="hero__actions">
            <Link className="primary-link" href={localizePath(locale, "/film-projects")}>
              Open film projects
            </Link>
            <Link className="secondary-link" href={localizePath(locale, "/studios")}>
              Explore studios
            </Link>
          </div>
        </div>
        <div className="hero__media">
          {home.hero.image?.url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img alt={home.hero.image.title ?? ""} className="hero__image" src={home.hero.image.url} />
          ) : (
            <div className="hero__placeholder">
              <span>Foundation Starter</span>
              <strong>Cinema, production, and public programs.</strong>
            </div>
          )}
        </div>
      </section>

      <section className="intro-band">
        <div className="intro-band__copy">
          {home.intro.heading ? <p className="intro-band__eyebrow">{home.intro.heading}</p> : null}
          {home.intro.body ? <div dangerouslySetInnerHTML={{ __html: home.intro.body }} /> : null}
        </div>
      </section>

      <section className="tile-grid">
        {home.featuredTiles.map((tile) => (
          <article className="tile-card" key={`${tile.title}-${tile.ctaHref}`}>
            <p className="tile-card__kicker">{tile.title}</p>
            <p>{tile.description}</p>
            <Link className="tile-card__link" href={localizePath(locale, tile.ctaHref)}>
              {tile.ctaLabel}
            </Link>
          </article>
        ))}
      </section>

      <SectionBlocks locale={locale} sections={home.sections} />
    </>
  );
}
