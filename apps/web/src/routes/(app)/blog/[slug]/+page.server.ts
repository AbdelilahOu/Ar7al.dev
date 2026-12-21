import { getPostBySlug, getPosts, getPostsBySlugs } from "$lib/data/posts";
import { getProjectsBySlugs } from "$lib/data/projects";
import { error } from "@sveltejs/kit";

import type { EntryGenerator, PageServerLoad } from "./$types";

export const prerender = true;

export const entries: EntryGenerator = () => {
  return getPosts().map((post) => ({ slug: post.slug }));
};

export const load: PageServerLoad = async ({ params }) => {
  const postEntry = getPostBySlug(params.slug);
  if (!postEntry) {
    throw error(404, `Post not found: ${params.slug}`);
  }

  const { cover, coverLight, wordCount, postNumber, slug, ...meta } = postEntry;
  const relatedPosts = getPostsBySlugs(meta.relatedPosts).filter(
    (related) => related.slug !== params.slug,
  );
  const relatedProjects = getProjectsBySlugs(meta.relatedProjects);

  return {
    meta,
    cover: cover ?? null,
    coverLight: coverLight ?? null,
    wordCount,
    postNumber,
    slug,
    relatedPosts,
    relatedProjects,
  };
};
