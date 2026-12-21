import { error } from "@sveltejs/kit";

import type { PageLoad } from "./$types";

export const load: PageLoad = async ({ data, params }) => {
  try {
    const entry = await import(`@career/${params.slug}.md`);
    return {
      ...data,
      content: entry.default,
    };
  } catch {
    throw error(404, `Experience not found: ${params.slug}`);
  }
};
