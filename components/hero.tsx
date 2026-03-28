import Link from "next/link";

import type { Cta, Hero as HeroPayload } from "@/lib/api";
import { isExternalHref, localizePath } from "@/lib/locale-path";

import { RichHtml } from "./rich-html";


function renderHref(locale: string, href?: string | null) {
  if (!href) {
    return "";
  }
  return isExternalHref(href) ? href : localizePath(locale, href);
}


function ActionLink({
  cta,
  className,
  locale,
}: {
  cta?: Cta | null;
  className: string;
  locale: string;
}) {
  if (!cta?.href || !cta?.label) {
    return null;
  }

  return (
    <Link className={className} href={renderHref(locale, cta.href)}>
      {cta.label}
    </Link>
  );
}


export function Hero({
  hero,
  locale,
  eyebrow,
  fallbackLabel,
  variant = "default",
}: {
  hero: HeroPayload;
  locale: string;
  eyebrow?: string | null;
  fallbackLabel?: string;
  variant?: "default" | "profile";
}) {
  const media = hero.media;
  const videoUrl = media?.type === "video" ? media.videoUrl ?? undefined : undefined;
  const isVideoHero = !!videoUrl;
  const heroClassName = [
    "hero",
    isVideoHero ? "hero--video" : "",
    variant === "profile" ? "hero--profile" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section className={heroClassName}>
      {isVideoHero ? (
        <>
          <div className="hero__video-shell">
            {media?.image?.url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img alt={media.image.title ?? hero.title ?? ""} className="hero__video-poster" src={media.image.url} />
            ) : null}
            <iframe
              allow="autoplay; fullscreen; picture-in-picture"
              className="hero__iframe hero__iframe--background"
              src={videoUrl}
              title={hero.title || "Lighthouse Labs"}
            />
          </div>
          <div className="hero__video-overlay" />
          <div className="hero__copy hero__copy--video">
            {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
            <h1>{hero.title || "Lighthouse Labs"}</h1>
            <RichHtml className="hero__body rich-copy" html={hero.subtitle} />
            <div className="hero__actions">
              <ActionLink className="button button--primary" cta={hero.primaryCta} locale={locale} />
              <ActionLink className="button button--secondary" cta={hero.secondaryCta} locale={locale} />
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="hero__copy">
            {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
            <h1>{hero.title || "Lighthouse Labs"}</h1>
            <RichHtml className="hero__body rich-copy" html={hero.subtitle} />
            <div className="hero__actions">
              <ActionLink className="button button--primary" cta={hero.primaryCta} locale={locale} />
              <ActionLink className="button button--secondary" cta={hero.secondaryCta} locale={locale} />
            </div>
          </div>
          <div className="hero__media">
            {videoUrl ? (
              <iframe
                allow="autoplay; fullscreen; picture-in-picture"
                className="hero__iframe"
                src={videoUrl}
                title={hero.title || "Lighthouse Labs"}
              />
            ) : media?.image?.url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img alt={media.image.title ?? hero.title ?? ""} className="hero__image" src={media.image.url} />
            ) : (
              <div className="hero__placeholder">
                <span>{fallbackLabel || "Curated CMS"}</span>
                <strong>{hero.title || "Lighthouse Labs"}</strong>
              </div>
            )}
          </div>
        </>
      )}
    </section>
  );
}
