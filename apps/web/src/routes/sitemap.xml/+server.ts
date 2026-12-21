import { getExperiences } from "$lib/data/experiences";
import { getPosts } from "$lib/data/posts";
import { getProjects } from "$lib/data/projects";
import { HIRE_ME_UPDATED_AT, normalizeIsoDate, SITE_HOME_URL, SITE_ORIGIN } from "$lib/site";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function urlEntry(loc: string, lastmod?: string, image?: string): string {
  const locTag = `<loc>${escapeXml(loc)}</loc>`;
  const lastmodTag = lastmod ? `<lastmod>${escapeXml(lastmod)}</lastmod>` : "";
  const imageTag = image
    ? `<image:image><image:loc>${escapeXml(image)}</image:loc></image:image>`
    : "";
  return `<url>${locTag}${lastmodTag}${imageTag}</url>`;
}

function latestDate(dates: (string | undefined)[]): string | undefined {
  const valid = dates.filter((date): date is string => Boolean(date)).sort();
  return valid.at(-1);
}

export async function GET() {
  const origin = SITE_ORIGIN;
  const posts = getPosts();
  const projects = getProjects();
  const experiences = getExperiences();

  const latestPost = latestDate(posts.map((post) => normalizeIsoDate(post.updatedAt ?? post.date)));
  const latestProject = latestDate(
    projects.map((project) => normalizeIsoDate(project.updatedAt ?? project.createdAt)),
  );
  const latestExperience = latestDate(
    experiences.map((experience) =>
      normalizeIsoDate(experience.updatedAt ?? experience.endDate ?? experience.startDate),
    ),
  );

  const urls: string[] = [];

  urls.push(
    urlEntry(
      SITE_HOME_URL,
      latestDate([latestPost, latestProject, latestExperience, HIRE_ME_UPDATED_AT]),
    ),
  );
  urls.push(urlEntry(`${origin}/blog`, latestPost));
  urls.push(urlEntry(`${origin}/projects`, latestProject));
  urls.push(urlEntry(`${origin}/career`, latestExperience));
  urls.push(urlEntry(`${origin}/hire-me`, HIRE_ME_UPDATED_AT));

  for (const post of posts) {
    urls.push(
      urlEntry(
        `${origin}/blog/${post.slug}`,
        normalizeIsoDate(post.updatedAt ?? post.date),
        post.cover ? `${origin}${post.cover.img.src}` : undefined,
      ),
    );
  }

  for (const project of projects) {
    urls.push(
      urlEntry(
        `${origin}/projects/${project.slug}`,
        normalizeIsoDate(project.updatedAt ?? project.createdAt),
        project.cover ? `${origin}${project.cover.img.src}` : undefined,
      ),
    );
  }

  for (const experience of experiences) {
    const lastmod = experience.updatedAt ?? experience.endDate ?? experience.startDate;
    urls.push(urlEntry(`${origin}/career/${experience.slug}`, normalizeIsoDate(lastmod)));
  }

  const body =
    `<?xml version="1.0" encoding="UTF-8"?>` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">` +
    urls.join("") +
    `</urlset>`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600",
    },
  });
}

export const prerender = true;
