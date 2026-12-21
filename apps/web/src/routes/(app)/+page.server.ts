import { getLatestExperiences } from "$lib/data/experiences";
import { getLatestPosts } from "$lib/data/posts";
import { getLatestProjects } from "$lib/data/projects";

import type { PageServerLoad } from "./$types";

export const prerender = true;

export const load: PageServerLoad = async () => {
  return {
    experiences: getLatestExperiences(2),
    featuredProjects: getLatestProjects(2),
    latestPosts: getLatestPosts(2),
    year: new Date().getFullYear(),
  };
};
