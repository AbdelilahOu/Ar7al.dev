import { error } from "@sveltejs/kit";

import type { PageLoad } from "./$types";

export const load: PageLoad = async ({ data, params }) => {
  try {
    const post = await import(`@posts/${data.postNumber}.${params.slug}.md`);
    return {
      ...data,
      content: post.default,
    };
  } catch {
    throw error(404, `Post not found: ${params.slug}`);
  }
};
