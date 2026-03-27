import "server-only";

import { getRequiredApiBase } from "@/lib/server-env";


type QueryValue = string | number | boolean | null | undefined;
type QueryParams = Record<string, QueryValue>;

export type ImageAsset = {
  url: string;
  title?: string | null;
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
    colorPrimary: string;
    colorSecondary: string;
    colorAccent: string;
    backgroundColor: string;
    fontFamily: string;
    logoUrl?: string | null;
  };
  nav: Array<{
    label: string;
    href: string;
    openInNewTab?: boolean;
  }>;
  footer: {
    groups: Array<{
      title: string;
      links: Array<{
        label: string;
        href: string;
        openInNewTab?: boolean;
      }>;
    }>;
    contact: {
      heading?: string | null;
      body?: string | null;
      email?: string | null;
    };
    socials: Array<{
      label: string;
      url: string;
    }>;
  };
  announcement?: {
    label?: string | null;
    body?: string | null;
    linkLabel?: string | null;
    linkUrl?: string | null;
  } | null;
};

export type StreamBlock = {
  type: string;
  value: Record<string, unknown>;
};

export type HomePayload = {
  site: SiteConfig["site"];
  locale: string;
  hero: {
    eyebrow?: string | null;
    title?: string | null;
    body?: string | null;
    image?: ImageAsset | null;
  };
  intro: {
    heading?: string | null;
    body?: string | null;
  };
  featuredTiles: Array<{
    title: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
  }>;
  sections: StreamBlock[];
  seo: {
    title?: string | null;
    description?: string | null;
  };
};

export type NarrativePagePayload = {
  routeKey: string;
  locale: string;
  title: string;
  subtitle?: string | null;
  hero: {
    title?: string | null;
    body?: string | null;
    image?: ImageAsset | null;
  };
  sections: StreamBlock[];
  primaryCta?: {
    label?: string | null;
    url?: string | null;
  } | null;
  seo: {
    title?: string | null;
    description?: string | null;
  };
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
  return (await response.json()) as T;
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


export async function fetchNarrativePage(hostname: string, routeKey: string, locale?: string) {
  return requestJson<NarrativePagePayload>(`/pages/${encodeURIComponent(routeKey)}`, {
    domain: normalizeHostname(hostname),
    locale,
  });
}
