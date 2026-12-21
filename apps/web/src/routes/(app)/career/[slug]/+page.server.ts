import { getAdjacentExperiences, getExperienceBySlug, getExperiences } from "$lib/data/experiences";
import { error } from "@sveltejs/kit";

import type { EntryGenerator, PageServerLoad } from "./$types";

export const prerender = true;

export const entries: EntryGenerator = () => {
  return getExperiences().map((e) => ({ slug: e.slug }));
};

export const load: PageServerLoad = async ({ params }) => {
  const experience = getExperienceBySlug(params.slug);
  if (!experience) {
    throw error(404, `Experience not found: ${params.slug}`);
  }

  const { slug, ...meta } = experience;
  const { previous, next } = getAdjacentExperiences(params.slug);

  return {
    meta,
    slug,
    previous,
    next,
  };
};
