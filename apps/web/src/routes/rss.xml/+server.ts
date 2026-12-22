import { getPosts } from "$lib/data/posts";
import { getProjects, techNames } from "$lib/data/projects";
import { SITE_ORIGIN } from "$lib/site";

interface FeedItem {
  title: string;
  link: string;
  description: string;
  date: string;
  updatedAt: string;
  categories: string[];
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const origin = SITE_ORIGIN;
  const posts = getPosts();
  const projects = getProjects();

  const entries: FeedItem[] = [
    ...posts.map((post) => ({
      title: post.title,
      link: `${origin}/blog/${post.slug}`,
      description: post.seoDescription ?? post.description,
      date: post.date,
      updatedAt: post.updatedAt ?? post.date,
      categories: ["Blog", ...post.tags],
    })),
    ...projects.map((project) => ({
      title: project.title,
      link: `${origin}/projects/${project.slug}`,
      description: project.seoDescription ?? project.description,
      date: project.createdAt,
      updatedAt: project.updatedAt ?? project.createdAt,
      categories: ["Project", ...techNames(project.tech).slice(0, 5)],
    })),
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const latestTimestamp = entries.reduce((max, item) => {
    const time = new Date(item.updatedAt).getTime();
    return Number.isNaN(time) ? max : Math.max(max, time);
  }, 0);
  const lastBuildDate = latestTimestamp > 0 ? new Date(latestTimestamp).toUTCString() : undefined;

  const items = entries
    .map((item) => {
      const pubDate = new Date(item.date).toUTCString();
      const categories = item.categories
        .map((category) => `<category>${escapeXml(category)}</category>`)
        .join("");
      return (
        `<item>` +
        `<title>${escapeXml(item.title)}</title>` +
        `<link>${escapeXml(item.link)}</link>` +
        `<guid isPermaLink="true">${escapeXml(item.link)}</guid>` +
        `<description>${escapeXml(item.description)}</description>` +
        `<pubDate>${pubDate}</pubDate>` +
        categories +
        `</item>`
      );
    })
    .join("");

  const body =
    `<?xml version="1.0" encoding="UTF-8"?>` +
    `<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">` +
    `<channel>` +
    `<title>${escapeXml("Abdelilah Ouaadouch — Blog & Projects")}</title>` +
    `<link>${escapeXml(origin)}</link>` +
    `<description>Technical articles and software projects in Go, Rust, TypeScript, and Cloudflare Workers.</description>` +
    `<language>en-us</language>` +
    (lastBuildDate ? `<lastBuildDate>${lastBuildDate}</lastBuildDate>` : "") +
    `<atom:link href="${escapeXml(`${origin}/rss.xml`)}" rel="self" type="application/rss+xml"/>` +
    items +
    `</channel>` +
    `</rss>`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600",
    },
  });
}

export const prerender = true;
