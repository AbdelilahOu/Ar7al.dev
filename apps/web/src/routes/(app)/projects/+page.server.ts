import { getProjects } from "$lib/data/projects";

import type { PageServerLoad } from "./$types";

export const prerender = true;

export const load: PageServerLoad = async () => {
  return { projects: getProjects() };
};
