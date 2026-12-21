import { error } from "@sveltejs/kit";

import type { PageLoad } from "./$types";

export const load: PageLoad = async ({ data, params }) => {
  try {
    const project = await import(`@projects/${params.slug}.md`);
    return {
      ...data,
      content: project.default,
    };
  } catch {
    throw error(404, `Project not found: ${params.slug}`);
  }
};
