import Link from "next/link";

import type {
  AboutPagePayload,
  ContactPagePayload,
  HomePayload,
  PersonDetailPayload,
  ProjectDetailPayload,
  ProjectsPagePayload,
  SpacesPagePayload,
} from "@/lib/api";
import { isExternalHref, localizePath } from "@/lib/locale-path";

import { Hero } from "./hero";
import { ProjectCardGrid } from "./project-cards";
import { ProjectSectionCarousel } from "./project-section-carousel";
import { RichHtml } from "./rich-html";
import { SectionRenderer } from "./section-renderer";
import { SpaceSection } from "./space-section";
import { TeamSection } from "./team-section";


function renderHref(locale: string, href?: string | null) {
  if (!href) {
    return "";
  }
  return isExternalHref(href) ? href : localizePath(locale, href);
}


function EmptyState({
  title,
  body,
}: {
  title: string;
  body: string;
}) {
  return (
    <section className="hero hero--fallback">
      <div className="hero__copy">
        <p className="eyebrow">Lighthouse Labs</p>
        <h1>{title}</h1>
        <p>{body}</p>
      </div>
    </section>
  );
}


function ProjectInfoPanel({
  locale,
  project,
}: {
  locale: string;
  project: ProjectDetailPayload;
}) {
  const isFr = locale.startsWith("fr");
  const infoItems = [
    { label: isFr ? "Format" : "Format", value: project.metadata.format },
    { label: isFr ? "Direction" : "Direction", value: project.metadata.directors },
    { label: isFr ? "Annee" : "Year", value: project.metadata.productionYear },
    { label: isFr ? "Pays de production" : "Production countries", value: project.metadata.productionCountries },
    { label: isFr ? "Langues" : "Languages", value: project.metadata.languages },
  ].filter((item) => item.value);

  if (!infoItems.length) {
    return null;
  }

  return (
    <section className="panel">
      <div className="section-header">
        <p className="eyebrow">{isFr ? "Fiche projet" : "Project info"}</p>
        <h2>{isFr ? "Informations" : "Information"}</h2>
      </div>
      <dl className="info-grid">
        {infoItems.map((item) => (
          <div className="info-grid__item" key={item.label}>
            <dt>{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}


function ProjectCredits({
  locale,
  project,
}: {
  locale: string;
  project: ProjectDetailPayload;
}) {
  const isFr = locale.startsWith("fr");

  if (!project.credits.length && !project.externalLinks.length) {
    return null;
  }

  return (
    <section className="panel">
      <div className="section-header">
        <p className="eyebrow">{isFr ? "Credits" : "Credits"}</p>
        <h2>{isFr ? "Equipe et liens" : "Credits and links"}</h2>
      </div>
      {project.credits.length ? (
        <div className="credit-list">
          {project.credits.map((credit) => (
            <article className="credit-list__item" key={`${credit.role}-${credit.value ?? credit.person?.slug ?? "empty"}`}>
              <p className="eyebrow">{credit.role}</p>
              <h3>{credit.person?.name ?? credit.value ?? credit.role}</h3>
              {credit.person?.role ? <p>{credit.person.role}</p> : null}
              {!credit.person && credit.value ? <p>{credit.value}</p> : null}
            </article>
          ))}
        </div>
      ) : null}
      {project.externalLinks.length ? (
        <div className="link-row">
          {project.externalLinks.map((link) => (
            <Link
              className="button button--secondary"
              href={renderHref(locale, link.href)}
              key={`${link.label}-${link.href}`}
              rel={link.openInNewTab ? "noreferrer" : undefined}
              target={link.openInNewTab ? "_blank" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </div>
      ) : null}
    </section>
  );
}


export function HomePageView({
  home,
  locale,
}: {
  home: HomePayload | null;
  locale: string;
}) {
  const isFr = locale.startsWith("fr");

  if (!home) {
    return (
      <EmptyState
        body={isFr ? "Demarrez le backend et semez le CMS pour charger le contenu de la page d accueil." : "Start the backend and seed the CMS to load the home page content."}
        title={isFr ? "La page d accueil n est pas encore disponible." : "The home page is not available yet."}
      />
    );
  }

  return (
    <>
      <Hero fallbackLabel="Studio platform" hero={home.hero} locale={locale} />
      <SectionRenderer locale={locale} sections={home.sections} />
    </>
  );
}


export function AboutPageView({
  page,
  locale,
}: {
  page: AboutPagePayload | null;
  locale: string;
}) {
  const isFr = locale.startsWith("fr");

  if (!page) {
    return <EmptyState body={isFr ? "Publiez la page A propos dans Wagtail pour la charger ici." : "Publish the About page in Wagtail to load it here."} title={isFr ? "A propos de Lighthouse Labs" : "About Lighthouse Labs"} />;
  }

  return (
    <>
      <Hero
        eyebrow={page.title}
        fallbackLabel="About"
        hero={{
          title: page.introTitle || page.title,
          subtitle: page.introText,
          media: page.introImage ? { type: "image", image: page.introImage } : null,
        }}
        locale={locale}
      />
      <TeamSection locale={locale} people={page.teamMembers} />
      <div className="about-columns">
        <div className="about-column">
          <SectionRenderer locale={locale} sections={page.services} />
        </div>
        <div className="about-column">
          <SectionRenderer locale={locale} sections={page.studiosEquipment} />
        </div>
      </div>
    </>
  );
}


export function SpacesPageView({
  page,
  locale,
}: {
  page: SpacesPagePayload | null;
  locale: string;
}) {
  const isFr = locale.startsWith("fr");

  if (!page) {
    return <EmptyState body={isFr ? "Publiez la page Espaces dans Wagtail pour la charger ici." : "Publish the Spaces page in Wagtail to load it here."} title={isFr ? "Espaces" : "Spaces"} />;
  }

  const heroImage = page.spaces.find((space) => space.mainImage?.url)?.mainImage ?? null;

  return (
    <>
      <Hero
        eyebrow={page.title}
        fallbackLabel="Spaces"
        hero={{
          title: page.title,
          subtitle: page.introText,
          media: heroImage ? { type: "image", image: heroImage } : null,
        }}
        locale={locale}
      />
      <SpaceSection locale={locale} spaces={page.spaces} />
    </>
  );
}


export function ProjectsPageView({
  page,
  locale,
}: {
  page: ProjectsPagePayload | null;
  locale: string;
}) {
  const isFr = locale.startsWith("fr");

  if (!page) {
    return <EmptyState body={isFr ? "Publiez la page Projets dans Wagtail pour la charger ici." : "Publish the Projects page in Wagtail to load it here."} title={isFr ? "Projets" : "Projects"} />;
  }

  const heroImage =
    page.sections
      .flatMap((section) => section.projects)
      .find((project) => project.coverImage?.url)?.coverImage ?? null;

  return (
    <>
      <Hero
        eyebrow={page.title}
        fallbackLabel="Projects"
        hero={{
          title: page.title,
          subtitle: page.introText,
          media: heroImage ? { type: "image", image: heroImage } : null,
        }}
        locale={locale}
      />
      <div className="section-stack">
        {page.sections.map((section) => {
          const isPostProduction = section.title.toLowerCase().includes("post-production");

          if (isPostProduction) {
            return (
              <ProjectSectionCarousel
                intro={section.intro}
                key={section.title}
                locale={locale}
                projects={section.projects}
                title={section.title}
              />
            );
          }

          return (
            <section className="panel" key={section.title}>
              <div className="section-header">
                <p className="eyebrow">{isFr ? "Section curee" : "Curated section"}</p>
                <h2>{section.title}</h2>
                <RichHtml className="rich-copy" html={section.intro} />
              </div>
              <ProjectCardGrid locale={locale} projects={section.projects} />
            </section>
          );
        })}
      </div>
    </>
  );
}


export function ContactPageView({
  page,
  locale,
}: {
  page: ContactPagePayload | null;
  locale: string;
}) {
  const isFr = locale.startsWith("fr");

  if (!page) {
    return <EmptyState body={isFr ? "Publiez la page Contact dans Wagtail pour la charger ici." : "Publish the Contact page in Wagtail to load it here."} title={isFr ? "Contact" : "Contact"} />;
  }

  return (
    <>
      <Hero
        eyebrow={page.title}
        fallbackLabel="Contact"
        hero={{
          title: page.title,
          subtitle: page.introText,
        }}
        locale={locale}
      />
      <section className="contact-grid">
        <article className="panel">
          <div className="section-header">
            <p className="eyebrow">{isFr ? "Formulaire" : "Form"}</p>
            <h2>{isFr ? "Contact" : "Contact"}</h2>
          </div>
          <RichHtml className="embed-frame" html={page.formEmbed} />
        </article>
        {page.mapEmbed ? (
          <article className="panel">
            <div className="section-header">
              <p className="eyebrow">{isFr ? "Carte" : "Map"}</p>
              <h2>{isFr ? "Nous trouver" : "Find us"}</h2>
            </div>
            <div className="embed-frame" dangerouslySetInnerHTML={{ __html: page.mapEmbed }} />
          </article>
        ) : null}
      </section>
    </>
  );
}


export function ProjectDetailView({
  project,
  locale,
}: {
  project: ProjectDetailPayload | null;
  locale: string;
}) {
  const isFr = locale.startsWith("fr");

  if (!project) {
    return <EmptyState body={isFr ? "Ce projet n est pas disponible pour le moment." : "This project is not available right now."} title={isFr ? "Projet indisponible" : "Project unavailable"} />;
  }

  return (
    <>
      <Hero
        eyebrow={[project.type, project.year].filter(Boolean).join(" . ")}
        fallbackLabel="Project"
        hero={{
          title: project.title,
          subtitle: project.shortDescription || project.listingSummary,
          media: project.coverImage ? { type: "image", image: project.coverImage } : null,
        }}
        locale={locale}
      />
      {project.videoEmbed ? (
        <section className="panel">
          <div className="section-header">
            <p className="eyebrow">{isFr ? "Video" : "Video"}</p>
            <h2>{isFr ? "Projection" : "Screening"}</h2>
          </div>
          <div className="video-frame">
            <iframe
              allow="autoplay; fullscreen; picture-in-picture"
              src={project.videoEmbed}
              title={project.title}
            />
          </div>
        </section>
      ) : null}
      <ProjectInfoPanel locale={locale} project={project} />
      {project.synopsis ? (
        <section className="panel">
          <div className="section-header">
            <p className="eyebrow">{isFr ? "Synopsis" : "Synopsis"}</p>
            <h2>{isFr ? "Synopsis" : "Synopsis"}</h2>
          </div>
          <RichHtml className="rich-copy" html={project.synopsis} />
        </section>
      ) : null}
      <SectionRenderer locale={locale} sections={project.fullDescription} />
      <ProjectCredits locale={locale} project={project} />
    </>
  );
}


export function PersonDetailView({
  person,
  locale,
}: {
  person: PersonDetailPayload | null;
  locale: string;
}) {
  const isFr = locale.startsWith("fr");

  if (!person) {
    return <EmptyState body={isFr ? "Ce profil n est pas disponible pour le moment." : "This profile is not available right now."} title={isFr ? "Profil indisponible" : "Profile unavailable"} />;
  }

  const displaySections =
    person.slug === "mattis-appelqvist"
      ? person.sections
          .map((section) => {
            if (section.type !== "project_highlights") {
              return section;
            }

            if (section.heading === "Directing") {
              return {
                ...section,
                layout: "compact" as const,
                projects: section.projects.filter((project) => project.slug !== "pinacoteka"),
              };
            }

            if (section.heading === "Installation") {
              return {
                ...section,
                layout: "compact" as const,
              };
            }

            return section;
          })
          .sort((left, right) => {
            const weight = (section: (typeof person.sections)[number]) => {
              if (section.type === "audio_playlist") {
                return 0;
              }
              if (section.type === "embed") {
                return 1;
              }
              if (section.type === "project_highlights" && section.heading === "Directing") {
                return 2;
              }
              if (section.type === "project_highlights" && section.heading === "Installation") {
                return 3;
              }
              return 10;
            };

            return weight(left) - weight(right);
          })
      : person.sections;

  return (
    <>
      <Hero
        eyebrow={person.role}
        fallbackLabel="Profile"
        hero={{
          title: person.name,
          subtitle: person.profileIntro,
          media: person.profileImage ? { type: "image", image: person.profileImage } : null,
          primaryCta: person.primaryCta,
        }}
        locale={locale}
        variant="profile"
      />
      {person.fullBio ? (
        <section className="panel">
          <div className="section-header">
            <p className="eyebrow">{isFr ? "Biographie" : "Biography"}</p>
          </div>
          <RichHtml className="rich-copy" html={person.fullBio} />
        </section>
      ) : null}
      <SectionRenderer locale={locale} sections={displaySections} />
      {person.links.length ? (
        <section className="panel">
          <div className="section-header">
            <p className="eyebrow">{isFr ? "Liens" : "Links"}</p>
            <h2>{isFr ? "Ailleurs" : "Elsewhere"}</h2>
          </div>
          <div className="link-row">
            {person.links.map((link) => (
              <a className="button button--secondary" href={link.url} key={link.url}>
                {link.label}
              </a>
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}
