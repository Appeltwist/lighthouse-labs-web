import "server-only";

import { getRequiredApiBase } from "@/lib/server-env";


type QueryValue = string | number | boolean | null | undefined;
type QueryParams = Record<string, QueryValue>;

export type ImageAsset = {
  url: string;
  title?: string | null;
  caption?: string | null;
};

export type LinkItem = {
  label: string;
  href: string;
  openInNewTab?: boolean;
};

export type Cta = {
  label?: string | null;
  href?: string | null;
};

export type SiteConfig = {
  site: {
    name: string;
    slug: string;
    hostname: string;
  };
  defaultLocale: string;
  locales: string[];
  brand: {
    siteName: string;
    logoUrl?: string | null;
    primaryColor: string;
    secondaryColor: string;
  };
  nav: LinkItem[];
  footer: {
    columns: Array<{
      title: string;
      links: LinkItem[];
    }>;
    socials: LinkItem[];
  };
  announcement?: {
    text?: string | null;
    linkLabel?: string | null;
    linkUrl?: string | null;
  } | null;
  contact: {
    email?: string | null;
    phone?: string | null;
    address?: string | null;
    googleMapsLink?: string | null;
    instagram?: string | null;
    vimeo?: string | null;
    linkedin?: string | null;
  };
};

export type Seo = {
  title?: string | null;
  description?: string | null;
};

export type Hero = {
  title?: string | null;
  subtitle?: string | null;
  media?: {
    type: string;
    image?: ImageAsset | null;
    videoUrl?: string | null;
  } | null;
  primaryCta?: Cta | null;
  secondaryCta?: Cta | null;
};

export type FeatureGridSection = {
  type: "feature_grid";
  heading?: string | null;
  intro?: string | null;
  items: Array<{
    title: string;
    description?: string | null;
    image?: ImageAsset | null;
    href?: string | null;
  }>;
};

export type RichTextSection = {
  type: "rich_text";
  heading?: string | null;
  body?: string | null;
};

export type GallerySection = {
  type: "gallery";
  heading?: string | null;
  caption?: string | null;
  surface?: string | null;
  images: ImageAsset[];
};

export type EmbedSection = {
  type: "embed";
  heading?: string | null;
  embedUrl: string;
  aspectRatio?: string | null;
};

export type CtaBandSection = {
  type: "cta_band";
  heading?: string | null;
  text?: string | null;
  cta?: Cta | null;
};

export type AudioTrack = {
  title: string;
  artist?: string | null;
  coverImage?: ImageAsset | null;
  audioUrl?: string | null;
  externalUrl?: string | null;
};

export type AudioPlaylistSection = {
  type: "audio_playlist";
  heading?: string | null;
  intro?: string | null;
  tracks: AudioTrack[];
};

export type HighlightStripSection = {
  type: "highlight_strip";
  heading?: string | null;
  items: Array<{
    title: string;
    body?: string | null;
    image?: ImageAsset | null;
    linkLabel?: string | null;
    href?: string | null;
  }>;
};

export type ProjectSummary = {
  title: string;
  slug: string;
  hasPublicPage: boolean;
  catalogSection?: string | null;
  type?: string | null;
  year?: string | null;
  directors?: string | null;
  listingSummary?: string | null;
  roles?: string | null;
  shortDescription?: string | null;
  coverImage?: ImageAsset | null;
  href?: string | null;
};

export type PersonSummary = {
  name: string;
  slug: string;
  hasPublicProfile: boolean;
  role?: string | null;
  shortBio?: string | null;
  profileImage?: ImageAsset | null;
  href?: string | null;
};

export type ProjectHighlightsSection = {
  type: "project_highlights";
  heading?: string | null;
  intro?: string | null;
  layout?: "default" | "compact" | null;
  projects: ProjectSummary[];
};

export type CollaborationsSection = {
  type: "collaborations";
  heading?: string | null;
  intro?: string | null;
  items: Array<{
    name: string;
    note?: string | null;
    image?: ImageAsset | null;
    href?: string | null;
  }>;
};

export type AwardsSection = {
  type: "awards";
  heading?: string | null;
  items: Array<{
    title: string;
    detail?: string | null;
  }>;
};

export type ContentSection =
  | RichTextSection
  | FeatureGridSection
  | GallerySection
  | CtaBandSection
  | ProjectHighlightsSection
  | EmbedSection
  | AudioPlaylistSection;

export type HomeSection =
  | HighlightStripSection
  | FeatureGridSection
  | GallerySection
  | CtaBandSection
  | ProjectHighlightsSection
  | CollaborationsSection
  | AwardsSection;

export type HomePayload = {
  locale: string;
  hero: Hero;
  sections: HomeSection[];
  seo: Seo;
};

export type AboutPagePayload = {
  routeKey: "about";
  locale: string;
  title: string;
  introTitle?: string | null;
  introText?: string | null;
  introImage?: ImageAsset | null;
  services: ContentSection[];
  studiosEquipment: ContentSection[];
  teamMembers: PersonSummary[];
  seo: Seo;
};

export type SpaceOffering = {
  title: string;
  description?: string | null;
  dailyRate?: string | null;
  hourlyRate?: string | null;
  capacity?: string | null;
  area?: string | null;
  includedFeatures?: string | null;
  extraServices?: string | null;
};

export type Space = {
  name: string;
  slug: string;
  shortDescription?: string | null;
  mainImage?: ImageAsset | null;
  gallery: ImageAsset[];
  area?: string | null;
  capacity?: string | null;
  equipment?: string | null;
  offerings: SpaceOffering[];
  bookingCta?: Cta | null;
};

export type SpacesPagePayload = {
  routeKey: "spaces";
  locale: string;
  title: string;
  introText?: string | null;
  spaces: Space[];
  seo: Seo;
};

export type ProjectsPagePayload = {
  routeKey: "projects";
  locale: string;
  title: string;
  introText?: string | null;
  sections: Array<{
    title: string;
    intro?: string | null;
    projects: ProjectSummary[];
  }>;
  seo: Seo;
};

export type ContactPagePayload = {
  routeKey: "contact";
  locale: string;
  title: string;
  introText?: string | null;
  formEmbed?: string | null;
  mapEmbed?: string | null;
  seo: Seo;
};

export type ProjectMetadata = {
  format?: string | null;
  directors?: string | null;
  productionYear?: string | null;
  productionCountries?: string | null;
  languages?: string | null;
};

export type ProjectCredit = {
  role: string;
  value?: string | null;
  person?: PersonSummary | null;
};

export type ProjectDetailPayload = ProjectSummary & {
  metadata: ProjectMetadata;
  synopsis?: string | null;
  fullDescription: ContentSection[];
  gallery: ImageAsset[];
  videoEmbed?: string | null;
  collaborators: PersonSummary[];
  credits: ProjectCredit[];
  externalLinks: LinkItem[];
};

export type PersonDetailPayload = PersonSummary & {
  profileIntro?: string | null;
  primaryCta?: Cta | null;
  fullBio?: string | null;
  sections: ContentSection[];
  links: Array<{
    label: string;
    url: string;
  }>;
  relatedProjects: ProjectSummary[];
};

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}


const API_BASE = getRequiredApiBase();


function normalizeHostname(hostname: string) {
  return hostname.split(":")[0].trim().toLowerCase();
}


// Temporary website withdrawal. Keep the original CMS record for future use.
const withdrawnProjectSlugs = new Set(["bhaba"]);

function filterProjectLists(key: string, value: unknown) {
  if ((key === "projects" || key === "relatedProjects") && Array.isArray(value)) {
    return value.filter((project: ProjectSummary) => !withdrawnProjectSlugs.has(project.slug));
  }
  return value;
}


async function requestJson<T>(path: string, params: QueryParams) {
  const url = new URL(`${API_BASE}${path}`);
  for (const [key, value] of Object.entries(params)) {
    if (value === null || value === undefined || value === "") {
      continue;
    }
    url.searchParams.set(key, String(value));
  }

  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) {
    throw new ApiError(`API request failed for ${path}`, response.status);
  }
  return JSON.parse(await response.text(), filterProjectLists) as T;
}


export async function fetchSiteConfig(hostname: string, locale?: string) {
  return requestJson<SiteConfig>("/site-config", {
    domain: normalizeHostname(hostname),
    locale,
  });
}


export async function fetchHome(hostname: string, locale?: string) {
  return requestJson<HomePayload>("/home", {
    domain: normalizeHostname(hostname),
    locale,
  });
}


export async function fetchPage<T>(hostname: string, routeKey: string, locale?: string) {
  return requestJson<T>(`/pages/${encodeURIComponent(routeKey)}`, {
    domain: normalizeHostname(hostname),
    locale,
  });
}


export async function fetchProjectDetail(hostname: string, slug: string, locale?: string) {
  if (withdrawnProjectSlugs.has(slug.toLowerCase())) {
    throw new ApiError("Project unavailable", 404);
  }
  return requestJson<ProjectDetailPayload>(`/projects/${encodeURIComponent(slug)}`, {
    domain: normalizeHostname(hostname),
    locale,
  });
}


export async function fetchPersonDetail(hostname: string, slug: string, locale?: string) {
  return requestJson<PersonDetailPayload>(`/people/${encodeURIComponent(slug)}`, {
    domain: normalizeHostname(hostname),
    locale,
  });
}
