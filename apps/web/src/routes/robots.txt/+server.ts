import { SITE_ORIGIN } from "$lib/site";

export const prerender = true;

export function GET() {
  const body = __IS_PREVIEW__
    ? ["User-agent: *", "Disallow: /", ""].join("\n")
    : [
        "# robots.txt for ar7al.dev",
        "",
        "User-agent: *",
        "Allow: /",
        "",
        "# Disallow internal/API routes",
        "Disallow: /api/",
        "",
        "# Sitemap location",
        `Sitemap: ${SITE_ORIGIN}/sitemap.xml`,
        "",
      ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600",
    },
  });
}
