import Link from "next/link";

import type { ContentSection, HomeSection } from "@/lib/api";
import { isExternalHref, localizePath } from "@/lib/locale-path";

import { AudioTrackList } from "./audio-track-list";
import { ProjectCardGrid } from "./project-cards";
import { RichHtml } from "./rich-html";


function renderHref(locale: string, href?: string | null) {
  if (!href) {
    return "";
  }
  return isExternalHref(href) ? href : localizePath(locale, href);
}


function GalleryBlock({
  heading,
  caption,
  images,
  surface,
}: {
  heading?: string | null;
  caption?: string | null;
  surface?: string | null;
  images: Array<{ url: string; title?: string | null; caption?: string | null }>;
}) {
  const panelClassName = surface === "light" ? "panel panel--light" : "panel";
  const galleryClassName = images.length === 1 ? "gallery-grid gallery-grid--single" : "gallery-grid";

  return (
    <section className={panelClassName}>
      {heading ? (
        <div className="section-header">
          <h2>{heading}</h2>
        </div>
      ) : null}
      <div className={galleryClassName}>
        {images.map((image) => (
          <figure key={image.url}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt={image.title ?? ""} src={image.url} />
            {image.caption ? <figcaption>{image.caption}</figcaption> : null}
          </figure>
        ))}
      </div>
      {caption ? <p className="panel__caption">{caption}</p> : null}
    </section>
  );
}


export function SectionRenderer({
  sections,
  locale,
}: {
  sections: Array<ContentSection | HomeSection>;
  locale: string;
}) {
  if (!sections.length) {
    return null;
  }

  const isFr = locale.startsWith("fr");

  return (
    <>
      {sections.map((section, index) => {
        if (section.type === "rich_text") {
          return (
            <section className="panel" key={`rich-${index}`}>
              {section.heading ? (
                <div className="section-header">
                  <p className="eyebrow">{isFr ? "Section" : "Section"}</p>
                  <h2>{section.heading}</h2>
                </div>
              ) : null}
              <RichHtml className="rich-copy" html={section.body} />
            </section>
          );
        }

        if (section.type === "feature_grid") {
          return (
            <section className="panel" key={`feature-grid-${index}`}>
              {(section.heading || section.intro) ? (
                <div className="section-header">
                  {section.heading ? <p className="eyebrow">{isFr ? "Apercu" : "Overview"}</p> : null}
                  {section.heading ? <h2>{section.heading}</h2> : null}
                  <RichHtml className="rich-copy" html={section.intro} />
                </div>
              ) : null}
              <div className="feature-grid">
                {section.items.map((item) => {
                  const card = (
                    <>
                      {item.image?.url ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img alt={item.image.title ?? item.title} className="feature-card__image" src={item.image.url} />
                      ) : null}
                      <div className="feature-card__content">
                        <h3>{item.title}</h3>
                        {item.description ? <p>{item.description}</p> : null}
                      </div>
                    </>
                  );

                  return item.href ? (
                    <Link className="feature-card feature-card--link" href={renderHref(locale, item.href)} key={`${item.title}-${index}`}>
                      {card}
                    </Link>
                  ) : (
                    <article className="feature-card" key={`${item.title}-${index}`}>
                      {card}
                    </article>
                  );
                })}
              </div>
            </section>
          );
        }

        if (section.type === "gallery") {
          return (
            <GalleryBlock
              caption={section.caption}
              heading={section.heading}
              images={section.images}
              key={`gallery-${index}`}
              surface={section.surface}
            />
          );
        }

        if (section.type === "embed") {
          const frameClassName = `video-frame video-frame--${section.aspectRatio ?? "wide"}`;

          return (
            <section className="panel" key={`embed-${index}`}>
              {section.heading ? (
                <div className="section-header">
                  <h2>{section.heading}</h2>
                </div>
              ) : null}
              <div className={frameClassName}>
                <iframe
                  allow="autoplay; fullscreen; picture-in-picture; clipboard-write"
                  src={section.embedUrl}
                  title={section.heading ?? `embed-${index}`}
                />
              </div>
            </section>
          );
        }

        if (section.type === "cta_band") {
          return (
            <section className="cta-band" key={`cta-${index}`}>
              {section.heading ? <h2>{section.heading}</h2> : null}
              <RichHtml className="rich-copy" html={section.text} />
              {section.cta?.href && section.cta.label ? (
                <Link className="button button--accent" href={renderHref(locale, section.cta.href)}>
                  {section.cta.label}
                </Link>
              ) : null}
            </section>
          );
        }

        if (section.type === "audio_playlist") {
          return (
            <section className="panel" key={`audio-playlist-${index}`}>
              {(section.heading || section.intro) ? (
                <div className="section-header">
                  {section.heading ? <h2>{section.heading}</h2> : null}
                  <RichHtml className="rich-copy" html={section.intro} />
                </div>
              ) : null}
              <AudioTrackList locale={locale} tracks={section.tracks} />
            </section>
          );
        }

        if (section.type === "highlight_strip") {
          return (
            <section className="panel" key={`highlight-strip-${index}`}>
              <div className="section-header">
                {section.heading ? <p className="eyebrow">{isFr ? "Actualites" : "News"}</p> : null}
                {section.heading ? <h2>{section.heading}</h2> : null}
              </div>
              <div className="highlight-strip">
                {section.items.map((item) => (
                  <article className="highlight-card" key={`${item.title}-${index}`}>
                    {item.image?.url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img alt={item.image.title ?? item.title} className="highlight-card__image" src={item.image.url} />
                    ) : null}
                    <div className="highlight-card__content">
                      <h3>{item.title}</h3>
                      {item.body ? <p>{item.body}</p> : null}
                      {item.href && item.linkLabel ? (
                        <Link className="text-link" href={renderHref(locale, item.href)}>
                          {item.linkLabel}
                        </Link>
                      ) : null}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          );
        }

        if (section.type === "project_highlights") {
          return (
            <section className="panel" key={`projects-${index}`}>
              <div className="section-header">
                {section.heading ? <p className="eyebrow">{isFr ? "Projets" : "Projects"}</p> : null}
                {section.heading ? <h2>{section.heading}</h2> : null}
                <RichHtml className="rich-copy" html={section.intro} />
              </div>
              <ProjectCardGrid compact={section.layout === "compact"} locale={locale} projects={section.projects} />
            </section>
          );
        }

        if (section.type === "collaborations") {
          return (
            <section className="panel" key={`collaborations-${index}`}>
              <div className="section-header">
                {section.heading ? <p className="eyebrow">{isFr ? "Collaborations" : "Collaborations"}</p> : null}
                {section.heading ? <h2>{section.heading}</h2> : null}
                <RichHtml className="rich-copy" html={section.intro} />
              </div>
              <div className="collaboration-grid">
                {section.items.map((item) => {
                  const inner = (
                    <>
                      {item.image?.url ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img alt={item.image.title ?? item.name} className="collaboration-card__image" src={item.image.url} />
                      ) : null}
                      <h3>{item.name}</h3>
                      {item.note ? <p>{item.note}</p> : null}
                    </>
                  );

                  return item.href ? (
                    <Link className="collaboration-card" href={renderHref(locale, item.href)} key={`${item.name}-${index}`}>
                      {inner}
                    </Link>
                  ) : (
                    <article className="collaboration-card" key={`${item.name}-${index}`}>
                      {inner}
                    </article>
                  );
                })}
              </div>
            </section>
          );
        }

        if (section.type === "awards") {
          return (
            <section className="panel" key={`awards-${index}`}>
              <div className="section-header">
                {section.heading ? <p className="eyebrow">{isFr ? "Prix" : "Awards"}</p> : null}
                {section.heading ? <h2>{section.heading}</h2> : null}
              </div>
              <div className="feature-grid">
                {section.items.map((item) => (
                  <article className="feature-card" key={`${item.title}-${index}`}>
                    <h3>{item.title}</h3>
                    {item.detail ? <p>{item.detail}</p> : null}
                  </article>
                ))}
              </div>
            </section>
          );
        }

        return null;
      })}
    </>
  );
}
