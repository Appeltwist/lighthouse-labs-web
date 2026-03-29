import Link from "next/link";

import type { ProjectSummary } from "@/lib/api";
import { isExternalHref, localizePath } from "@/lib/locale-path";


function renderHref(locale: string, href?: string | null) {
  if (!href) {
    return "";
  }
  return isExternalHref(href) ? href : localizePath(locale, href);
}


export function ProjectCardGrid({
  projects,
  locale,
  compact = false,
  className = "",
  overlayTitle = false,
}: {
  projects: ProjectSummary[];
  locale: string;
  compact?: boolean;
  className?: string;
  overlayTitle?: boolean;
}) {
  if (!projects.length) {
    return null;
  }

  const isFr = locale.startsWith("fr");
  const gridClassName = [
    "project-grid",
    projects.length === 1 ? "project-grid--single" : "",
    compact ? "project-grid--compact" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={gridClassName}>
      {projects.map((project) => {
        const href = renderHref(locale, project.href);
        const meta = [project.type, project.year].filter(Boolean).join(" . ");
        const summary = project.listingSummary || project.shortDescription || project.roles;
        const titleContent = project.href ? (
          <Link className="project-card__title-link" href={href}>
            {project.title}
          </Link>
        ) : (
          project.title
        );
        const mediaContent = project.coverImage?.url ? (
          <div className="project-card__media-frame">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt={project.coverImage.title ?? project.title}
              className="project-card__image"
              src={project.coverImage.url}
            />
            {overlayTitle ? (
              <div className="project-card__media-overlay">
                <span className="project-card__title-overlay">{project.title}</span>
              </div>
            ) : null}
          </div>
        ) : (
          <div className="project-card__placeholder">{project.title}</div>
        );

        return (
          <article
            className={`project-card${project.href ? " project-card--interactive" : ""}${overlayTitle ? " project-card--overlay" : ""}`}
            key={project.slug}
          >
            {project.href ? (
              <Link className="project-card__media-link" href={href}>
                {mediaContent}
              </Link>
            ) : (
              mediaContent
            )}
            {overlayTitle ? null : (
              <div className="project-card__content">
                {meta ? <p className="eyebrow">{meta}</p> : null}
                <h3>{titleContent}</h3>
                {project.directors ? <p className="project-card__meta">{project.directors}</p> : null}
                {summary ? <p className="project-card__summary">{summary}</p> : null}
                {project.href ? (
                  <Link className="text-link" href={href}>
                    {isFr ? "Ouvrir le projet" : "Open project"}
                  </Link>
                ) : (
                  <span className="text-link text-link--muted">
                    {isFr ? "Page detail inactive" : "Detail page inactive"}
                  </span>
                )}
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
