export const SITE_ORIGIN = "https://ar7al.dev";
export const SITE_HOME_URL = `${SITE_ORIGIN}/`;
export const SITE_NAME = "Abdelilah Ouaadouch";
export const SITE_WEBSITE_NAME = "Abdelilah Ouaadouch — Senior Go & TypeScript Backend Engineer";
export const SITE_EMAIL = "abdelilah4dev@gmail.com";
export const SITE_TWITTER = "@Abdelilah4dev";
export const HIRE_ME_UPDATED_AT = "2026-12-21";

export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;
export const OG_IMAGE_TYPE = "image/png";

export const SOCIAL_URLS = {
  linkedin: "https://www.linkedin.com/in/ar7al/",
  github: "https://github.com/AbdelilahOu",
  x: "https://x.com/Abdelilah4dev",
} as const;

export const PERSON_ID = `${SITE_ORIGIN}#person`;
export const WEBSITE_ID = `${SITE_ORIGIN}#website`;

export function normalizeIsoDate(value?: string | null): string | undefined {
  if (!value) return undefined;
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  if (/^\d{4}-\d{2}$/.test(value)) return `${value}-01`;
  if (/^\d{4}$/.test(value)) return `${value}-01-01`;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return undefined;
  return parsed.toISOString().slice(0, 10);
}

export function personNode(extra: Record<string, unknown> = {}): Record<string, unknown> {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: SITE_NAME,
    alternateName: "Ar7al",
    jobTitle: "Senior Backend Engineer",
    email: `mailto:${SITE_EMAIL}`,
    url: SITE_HOME_URL,
    image: `${SITE_ORIGIN}/social.png`,
    worksFor: {
      "@type": "Organization",
      name: "DEV-UP",
      url: "https://dev-up.io/",
    },
    address: {
      "@type": "PostalAddress",
      addressCountry: "MA",
      addressRegion: "Morocco",
    },
    sameAs: [SOCIAL_URLS.linkedin, SOCIAL_URLS.github, SOCIAL_URLS.x],
    ...extra,
  };
}

export function websiteNode(description?: string): Record<string, unknown> {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_WEBSITE_NAME,
    url: SITE_HOME_URL,
    inLanguage: "en",
    ...(description ? { description } : {}),
    publisher: {
      "@id": PERSON_ID,
    },
  };
}

export function breadcrumbNode(
  id: string,
  trail: Array<{ name: string; item: string }>,
): Record<string, unknown> {
  return {
    "@type": "BreadcrumbList",
    "@id": id,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_HOME_URL,
      },
      ...trail.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 2,
        name: crumb.name,
        item: crumb.item,
      })),
    ],
  };
}
