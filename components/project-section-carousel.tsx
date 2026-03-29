"use client";

import { useMemo, useRef, useState } from "react";

import type { ProjectSummary } from "@/lib/api";

import { ProjectCardGrid } from "./project-cards";
import { RichHtml } from "./rich-html";


export function ProjectSectionCarousel({
  title,
  intro,
  projects,
  locale,
}: {
  title: string;
  intro?: string | null;
  projects: ProjectSummary[];
  locale: string;
}) {
  const isFr = locale.startsWith("fr");
  const pages = useMemo(() => {
    const result: ProjectSummary[][] = [];

    for (let index = 0; index < projects.length; index += 4) {
      result.push(projects.slice(index, index + 4));
    }

    return result;
  }, [projects]);
  const [currentPage, setCurrentPage] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const canPaginate = pages.length > 1;

  if (!projects.length) {
    return null;
  }

  function goToPreviousPage() {
    setCurrentPage((page) => Math.max(page - 1, 0));
  }

  function goToNextPage() {
    setCurrentPage((page) => Math.min(page + 1, pages.length - 1));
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
    <section className="panel">
      <div className="section-header">
        <p className="eyebrow">{isFr ? "Section curee" : "Curated section"}</p>
        <h2>{title}</h2>
        <RichHtml className="rich-copy" html={intro} />
      </div>
      <div className="project-carousel">
        {canPaginate ? (
          <div className="project-carousel__nav">
            <div className="project-carousel__status">
              <span>{isFr ? "Selection" : "Selection"}</span>
              <strong>
                {String(currentPage + 1).padStart(2, "0")} / {String(pages.length).padStart(2, "0")}
              </strong>
            </div>
            <div className="project-carousel__controls">
              <button
                className="project-carousel__button"
                disabled={currentPage === 0}
                onClick={goToPreviousPage}
                type="button"
              >
                {isFr ? "Precedent" : "Previous"}
              </button>
              <button
                className="project-carousel__button"
                disabled={currentPage === pages.length - 1}
                onClick={goToNextPage}
                type="button"
              >
                {isFr ? "Suivant" : "Next"}
              </button>
            </div>
          </div>
        ) : null}
        <div
          className="project-carousel__viewport"
          onTouchEnd={(event) => handleTouchEnd(event.changedTouches[0]?.clientX ?? 0)}
          onTouchStart={(event) => handleTouchStart(event.touches[0]?.clientX ?? 0)}
        >
          <div
            className="project-carousel__track"
            style={{ transform: `translateX(-${currentPage * 100}%)` }}
          >
            {pages.map((pageProjects, pageIndex) => (
              <div className="project-carousel__page" key={`${title}-page-${pageIndex}`}>
                <ProjectCardGrid
                  className="project-grid--carousel"
                  locale={locale}
                  overlayTitle
                  projects={pageProjects}
                />
              </div>
            ))}
          </div>
        </div>
        {canPaginate ? (
          <div
            aria-label={isFr ? "Navigation de la section projets" : "Project section navigation"}
            className="project-carousel__dots"
            role="tablist"
          >
            {pages.map((_, pageIndex) => (
              <button
                aria-label={`${isFr ? "Aller a la page" : "Go to page"} ${pageIndex + 1}`}
                aria-selected={pageIndex === currentPage}
                className={`project-carousel__dot ${pageIndex === currentPage ? "is-active" : ""}`}
                key={`${title}-dot-${pageIndex}`}
                onClick={() => setCurrentPage(pageIndex)}
                role="tab"
                type="button"
              />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
