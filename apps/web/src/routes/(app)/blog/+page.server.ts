import { getPosts } from "$lib/data/posts";

import type { PageServerLoad } from "./$types";

export const prerender = true;

export const load: PageServerLoad = async () => {
  return { posts: getPosts() };
};
