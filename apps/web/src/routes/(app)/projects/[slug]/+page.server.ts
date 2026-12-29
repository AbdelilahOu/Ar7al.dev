import { getPostsBySlugs } from "$lib/data/posts";
import { getProjectBySlug, getProjects, getProjectsBySlugs } from "$lib/data/projects";
import { error } from "@sveltejs/kit";

import type { EntryGenerator, PageServerLoad } from "./$types";

export const prerender = true;

export const entries: EntryGenerator = () => {
  return getProjects().map((p) => ({ slug: p.slug }));
};

export const load: PageServerLoad = async ({ params }) => {
  const projectEntry = getProjectBySlug(params.slug);
  if (!projectEntry) {
    throw error(404, `Project not found: ${params.slug}`);
  }

  const { iconImage, cover, coverLight, slug, ...meta } = projectEntry;
  const relatedPosts = getPostsBySlugs(meta.relatedPosts);
  const relatedProjects = getProjectsBySlugs(meta.relatedProjects).filter(
    (related) => related.slug !== params.slug,
  );

  return {
    meta,
    icon: iconImage ?? null,
    cover: cover ?? null,
    coverLight: coverLight ?? null,
    slug,
    relatedPosts,
    relatedProjects,
  };
};
