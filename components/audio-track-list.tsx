"use client";

import { useMemo, useRef, useState } from "react";

import type { AudioTrack } from "@/lib/api";


function AudioTrackCard({
  track,
  locale,
}: {
  track: AudioTrack;
  locale: string;
}) {
  const isFr = locale.startsWith("fr");

  return (
    <article className="audio-card audio-card--compact">
      {track.coverImage?.url ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          alt={track.coverImage.title ?? track.title}
          className="audio-card__cover"
          src={track.coverImage.url}
        />
      ) : (
        <div className="audio-card__cover audio-card__cover--placeholder">
          <span>{track.title}</span>
        </div>
      )}
      <div className="audio-card__meta">
        <div className="audio-card__header">
          <div>
            <h3>{track.title}</h3>
            {track.artist ? <p>{track.artist}</p> : null}
          </div>
          {track.externalUrl ? (
            <a className="audio-card__source" href={track.externalUrl} rel="noreferrer" target="_blank">
              {isFr ? "Reference" : "Reference"}
            </a>
          ) : null}
        </div>
      </div>
      {track.audioUrl ? (
        <div className="audio-player audio-player--native">
          <audio
            className="audio-player__native"
            controls
            controlsList="nodownload noplaybackrate noremoteplayback"
            preload="metadata"
            src={track.audioUrl}
          >
            {isFr ? "Votre navigateur ne peut pas lire cet audio." : "Your browser cannot play this audio."}
          </audio>
        </div>
      ) : (
        <p className="audio-card__fallback">
          {isFr ? "Ajoutez un fichier audio dans le CMS pour activer la lecture integree." : "Add an audio file in the CMS to enable inline playback."}
        </p>
      )}
    </article>
  );
}


export function AudioTrackList({
  locale,
  tracks,
}: {
  locale: string;
  tracks: AudioTrack[];
}) {
  const isFr = locale.startsWith("fr");
  const pages = useMemo(() => {
    const result: AudioTrack[][] = [];

    for (let index = 0; index < tracks.length; index += 3) {
      result.push(tracks.slice(index, index + 3));
    }

    return result;
  }, [tracks]);
  const [currentPage, setCurrentPage] = useState(0);
  const touchStartX = useRef<number | null>(null);

  if (!tracks.length) {
    return null;
  }

  const totalPages = pages.length;
  const canPaginate = totalPages > 1;

  function goToPreviousPage() {
    setCurrentPage((page) => Math.max(page - 1, 0));
  }

  function goToNextPage() {
    setCurrentPage((page) => Math.min(page + 1, totalPages - 1));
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
      goToNextPage();
      return;
    }

    goToPreviousPage();
  }

  return (
    <div className="audio-carousel">
      {canPaginate ? (
        <div className="audio-carousel__nav">
          <div className="audio-carousel__status">
            <span>{isFr ? "Pistes" : "Tracks"}</span>
            <strong>
              {String(currentPage + 1).padStart(2, "0")} / {String(totalPages).padStart(2, "0")}
            </strong>
          </div>
          <div className="audio-carousel__controls">
            <button
              className="audio-carousel__button"
              disabled={currentPage === 0}
              onClick={goToPreviousPage}
              type="button"
            >
              {isFr ? "Precedent" : "Previous"}
            </button>
            <button
              className="audio-carousel__button"
              disabled={currentPage === totalPages - 1}
              onClick={goToNextPage}
              type="button"
            >
              {isFr ? "Suivant" : "Next"}
            </button>
          </div>
        </div>
      ) : null}
      <div
        className="audio-carousel__viewport"
        onTouchEnd={(event) => handleTouchEnd(event.changedTouches[0]?.clientX ?? 0)}
        onTouchStart={(event) => handleTouchStart(event.touches[0]?.clientX ?? 0)}
      >
        <div
          className="audio-carousel__track"
          style={{ transform: `translateX(-${currentPage * 100}%)` }}
        >
          {pages.map((pageTracks, pageIndex) => (
            <div className="audio-list audio-carousel__page" key={`audio-page-${pageIndex}`}>
              {pageTracks.map((track) => (
                <AudioTrackCard key={`${track.title}-${track.audioUrl ?? track.externalUrl ?? "track"}`} locale={locale} track={track} />
              ))}
            </div>
          ))}
        </div>
      </div>
      {canPaginate ? (
        <div className="audio-carousel__dots" role="tablist" aria-label={isFr ? "Navigation des pistes audio" : "Audio track navigation"}>
          {pages.map((_, pageIndex) => (
            <button
              aria-label={`${isFr ? "Aller a la page" : "Go to page"} ${pageIndex + 1}`}
              aria-selected={pageIndex === currentPage}
              className={`audio-carousel__dot ${pageIndex === currentPage ? "is-active" : ""}`}
              key={`audio-dot-${pageIndex}`}
              onClick={() => setCurrentPage(pageIndex)}
              role="tab"
              type="button"
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
