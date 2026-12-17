import { getLatestExperiences } from "$lib/data/experiences";
import { getLatestPosts } from "$lib/data/posts";
import { getLatestProjects } from "$lib/data/projects";
import { createApiClient } from "$lib/server/api";
import type { ContributionData } from "$lib/types";

import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ platform, setHeaders }) => {
  setHeaders({
    "cache-control": "public, max-age=0, s-maxage=3600",
  });

  const year = new Date().getFullYear();
  let githubContributions: ContributionData | null = null;

  if (platform?.env?.API) {
    try {
      const apiClient = createApiClient(platform.env.API);
      githubContributions = await apiClient.github.contributions({ year });
    } catch {
      githubContributions = null;
    }
  }

  return {
    experiences: getLatestExperiences(2),
    featuredProjects: getLatestProjects(2),
    latestPosts: getLatestPosts(2),
    githubContributions,
    year,
  };
};
