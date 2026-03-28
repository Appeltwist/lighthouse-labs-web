import Link from "next/link";

import type { PersonSummary } from "@/lib/api";
import { isExternalHref, localizePath } from "@/lib/locale-path";


function renderHref(locale: string, href?: string | null) {
  if (!href) {
    return "";
  }
  return isExternalHref(href) ? href : localizePath(locale, href);
}


export function TeamSection({
  people,
  locale,
  enableLinks = true,
}: {
  people: PersonSummary[];
  locale: string;
  enableLinks?: boolean;
}) {
  if (!people.length) {
    return null;
  }

  const isFr = locale.startsWith("fr");

  return (
    <section className="panel">
      <div className="section-header">
        <p className="eyebrow">{isFr ? "Equipe" : "Team"}</p>
        <h2>{isFr ? "Les personnes derriere le travail" : "The people behind the work"}</h2>
      </div>
      <div className="team-grid">
        {people.map((person) => {
          const href = renderHref(locale, person.href);
          const media = person.profileImage?.url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img alt={person.profileImage.title ?? person.name} className="team-card__image" src={person.profileImage.url} />
          ) : (
            <div className="team-card__placeholder">{person.name}</div>
          );

          return (
            <article className="team-card" key={person.slug}>
              {enableLinks && person.href ? (
                <Link className="team-card__media-link" href={href}>
                  {media}
                </Link>
              ) : (
                media
              )}
              <div className="team-card__content">
                {enableLinks && person.href ? (
                  <Link className="team-card__name-link" href={href}>
                    <h3>{person.name}</h3>
                  </Link>
                ) : (
                  <h3>{person.name}</h3>
                )}
                {person.role ? <p className="eyebrow">{person.role}</p> : null}
                {person.shortBio ? <p>{person.shortBio}</p> : null}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
