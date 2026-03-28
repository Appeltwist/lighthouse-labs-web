"use client";

import Link from "next/link";
import { useRef, useState } from "react";

import type { Space } from "@/lib/api";
import { isExternalHref, localizePath } from "@/lib/locale-path";

import { RichHtml } from "./rich-html";


function renderHref(locale: string, href?: string | null) {
  if (!href) {
    return "";
  }
  return isExternalHref(href) ? href : localizePath(locale, href);
}

function OfferingCarousel({
  space,
  locale,
}: {
  space: Space;
  locale: string;
}) {
  const isFr = locale.startsWith("fr");
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  if (!space.offerings.length) {
    return null;
  }

  const canPaginate = space.offerings.length > 1;

  function goToPrevious() {
    setCurrentIndex((index) => Math.max(index - 1, 0));
  }

  function goToNext() {
    setCurrentIndex((index) => Math.min(index + 1, space.offerings.length - 1));
  }

  function handleTouchStart(clientX: number) {
    touchStartX.current = clientX;
  }

  function handleTouchEnd(clientX: number) {
    if (touchStartX.current === null) {
      return;
    }

    const deltaX = clientX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(deltaX) < 40) {
      return;
    }

    if (deltaX < 0) {
      goToNext();
      return;
    }

    goToPrevious();
  }

  return (
    <div className="offering-carousel">
      {canPaginate ? (
        <div className="offering-carousel__nav">
          <div className="offering-carousel__status">
            <span>{isFr ? "Option" : "Option"}</span>
            <strong>
              {String(currentIndex + 1).padStart(2, "0")} / {String(space.offerings.length).padStart(2, "0")}
            </strong>
          </div>
          <div className="offering-carousel__controls">
            <button
              className="offering-carousel__button"
              disabled={currentIndex === 0}
              onClick={goToPrevious}
              type="button"
            >
              {isFr ? "Precedent" : "Previous"}
            </button>
            <button
              className="offering-carousel__button"
              disabled={currentIndex === space.offerings.length - 1}
              onClick={goToNext}
              type="button"
            >
              {isFr ? "Suivant" : "Next"}
            </button>
          </div>
        </div>
      ) : null}
      <div
        className="offering-carousel__viewport"
        onTouchEnd={(event) => handleTouchEnd(event.changedTouches[0]?.clientX ?? 0)}
        onTouchStart={(event) => handleTouchStart(event.touches[0]?.clientX ?? 0)}
      >
        <div
          className="offering-carousel__track"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {space.offerings.map((offering) => (
            <article className="offering-card offering-carousel__slide" key={`${space.slug}-${offering.title}`}>
              <div className="offering-card__head">
                <div>
                  <h3>{offering.title}</h3>
                  {offering.description ? <p>{offering.description}</p> : null}
                </div>
              </div>
              <div className="offering-card__rates">
                {offering.dailyRate ? (
                  <div className="offering-card__rate offering-card__rate--primary">
                    <span className="offering-card__rate-label">{isFr ? "Tarif jour" : "Day rate"}</span>
                    <strong>{offering.dailyRate}</strong>
                  </div>
                ) : null}
                {offering.hourlyRate ? (
                  <div className="offering-card__rate offering-card__rate--secondary">
                    <span className="offering-card__rate-label">{isFr ? "Tarif heure" : "Hourly"}</span>
                    <span className="offering-card__rate-value">{offering.hourlyRate}</span>
                  </div>
                ) : null}
              </div>
              {(offering.area || offering.capacity) ? (
                <div className="offering-card__meta">
                  {offering.area ? <span>{`${isFr ? "Surface" : "Area"}: ${offering.area}`}</span> : null}
                  {offering.capacity ? <span>{`${isFr ? "Capacite" : "Capacity"}: ${offering.capacity}`}</span> : null}
                </div>
              ) : null}
              {offering.includedFeatures ? (
                <div className="offering-card__detail">
                  <p className="eyebrow">{isFr ? "Inclus" : "Included"}</p>
                  <RichHtml className="rich-copy" html={offering.includedFeatures} />
                </div>
              ) : null}
              {offering.extraServices ? (
                <div className="offering-card__detail">
                  <p className="eyebrow">{isFr ? "Services additionnels" : "Extra services"}</p>
                  <RichHtml className="rich-copy" html={offering.extraServices} />
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </div>
      {canPaginate ? (
        <div
          aria-label={isFr ? "Navigation des options" : "Offering navigation"}
          className="offering-carousel__dots"
          role="tablist"
        >
          {space.offerings.map((offering, index) => (
            <button
              aria-label={`${isFr ? "Aller a l option" : "Go to option"} ${index + 1}: ${offering.title}`}
              aria-selected={index === currentIndex}
              className={`offering-carousel__dot ${index === currentIndex ? "is-active" : ""}`}
              key={`${space.slug}-dot-${offering.title}`}
              onClick={() => setCurrentIndex(index)}
              role="tab"
              type="button"
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}


export function SpaceSection({
  spaces,
  locale,
}: {
  spaces: Space[];
  locale: string;
}) {
  if (!spaces.length) {
    return null;
  }

  const isFr = locale.startsWith("fr");

  return (
    <div className="space-stack">
      {spaces.map((space) => (
        <section className="space-card" id={space.slug} key={space.slug}>
          <div className="space-card__media">
            {space.mainImage?.url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img alt={space.mainImage.title ?? space.name} className="space-card__image" src={space.mainImage.url} />
            ) : (
              <div className="space-card__placeholder">{space.name}</div>
            )}
            {space.gallery.length ? (
              <div className="space-card__gallery">
                {space.gallery.slice(0, 3).map((image) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img alt={image.title ?? space.name} key={`${space.slug}-${image.url}`} src={image.url} />
                ))}
              </div>
            ) : null}
          </div>
          <div className="space-card__content">
            <div className="section-header">
              <p className="eyebrow">{isFr ? "Espace" : "Space"}</p>
              <h2>{space.name}</h2>
            </div>
            {space.shortDescription ? <p className="space-card__lead">{space.shortDescription}</p> : null}
            {(space.area || space.capacity) ? (
              <div className="space-specs">
                {space.area ? (
                  <div className="space-spec">
                    <span className="eyebrow">{isFr ? "Surface" : "Area"}</span>
                    <strong>{space.area}</strong>
                  </div>
                ) : null}
                {space.capacity ? (
                  <div className="space-spec">
                    <span className="eyebrow">{isFr ? "Capacite" : "Capacity"}</span>
                    <strong>{space.capacity}</strong>
                  </div>
                ) : null}
              </div>
            ) : null}
            <RichHtml className="rich-copy" html={space.equipment} />
            <OfferingCarousel locale={locale} space={space} />
            {space.bookingCta?.href && space.bookingCta.label ? (
              <Link className="button button--primary" href={renderHref(locale, space.bookingCta.href)}>
                {space.bookingCta.label}
              </Link>
            ) : null}
          </div>
        </section>
      ))}
    </div>
  );
}
