import { getExperiences } from "$lib/data/experiences";

import type { PageServerLoad } from "./$types";

export const prerender = true;

export const load: PageServerLoad = async () => {
  return { experiences: getExperiences() };
};
