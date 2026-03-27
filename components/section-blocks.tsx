import Link from "next/link";

import type { ImageAsset, StreamBlock } from "@/lib/api";
import { localizePath } from "@/lib/locale-path";


function asRecord(value: unknown) {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}


function asString(value: unknown) {
  return typeof value === "string" ? value : "";
}


function asArray<T>(value: unknown) {
  return Array.isArray(value) ? (value as T[]) : [];
}


function asImage(value: unknown): ImageAsset | null {
  const record = asRecord(value);
  if (!record) {
    return null;
  }
  const url = asString(record.url);
  if (!url) {
    return null;
  }
  return { url, title: asString(record.title) || null };
}


function renderHtml(html: string) {
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}


function Block({ block, locale }: { block: StreamBlock; locale: string }) {
  const value = asRecord(block.value) ?? {};

  if (block.type === "rich_section") {
    return (
      <section className="content-panel content-panel--wide">
        {asString(value.heading) ? <p className="content-panel__eyebrow">{asString(value.heading)}</p> : null}
        <div className="rich-copy">{renderHtml(asString(value.body))}</div>
      </section>
    );
  }

  if (block.type === "feature_stack") {
    const items = asArray<Record<string, unknown>>(value.items);
    return (
      <section className="content-panel">
        {asString(value.heading) ? <h2>{asString(value.heading)}</h2> : null}
        <div className="feature-stack">
          {items.map((item, index) => (
            <article className="feature-card" key={`${asString(item.title)}-${index}`}>
              <h3>{asString(item.title)}</h3>
              {asString(item.body) ? <div className="rich-copy">{renderHtml(asString(item.body))}</div> : null}
            </article>
          ))}
        </div>
      </section>
    );
  }

  if (block.type === "gallery") {
    const images = asArray<unknown>(value.images).map(asImage).filter((item): item is ImageAsset => item !== null);
    return (
      <section className="content-panel">
        {asString(value.heading) ? <h2>{asString(value.heading)}</h2> : null}
        <div className="gallery-grid">
          {images.map((image, index) => (
            <figure key={`${image.url}-${index}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt={image.title ?? ""} src={image.url} />
              {image.title ? <figcaption>{image.title}</figcaption> : null}
            </figure>
          ))}
        </div>
        {asString(value.caption) ? <p className="content-panel__caption">{asString(value.caption)}</p> : null}
      </section>
    );
  }

  if (block.type === "faq") {
    const items = asArray<Record<string, unknown>>(value.items);
    return (
      <section className="content-panel">
        {asString(value.heading) ? <h2>{asString(value.heading)}</h2> : null}
        <div className="faq-list">
          {items.map((item, index) => (
            <details key={`${asString(item.question)}-${index}`}>
              <summary>{asString(item.question)}</summary>
              <div className="rich-copy">{renderHtml(asString(item.answer))}</div>
            </details>
          ))}
        </div>
      </section>
    );
  }

  if (block.type === "cta_section") {
    const buttonUrl = asString(value.button_url);
    return (
      <section className="cta-band">
        {asString(value.heading) ? <h2>{asString(value.heading)}</h2> : null}
        {asString(value.body) ? <div className="rich-copy">{renderHtml(asString(value.body))}</div> : null}
        {buttonUrl ? (
          <Link className="primary-link" href={localizePath(locale, buttonUrl)}>
            {asString(value.button_label) || "Open"}
          </Link>
        ) : null}
      </section>
    );
  }

  return null;
}


export function SectionBlocks({ sections, locale }: { sections: StreamBlock[]; locale: string }) {
  if (!sections.length) {
    return null;
  }
  return (
    <>
      {sections.map((block, index) => (
        <Block block={block} key={`${block.type}-${index}`} locale={locale} />
      ))}
    </>
  );
}
