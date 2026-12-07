import { getPostBySlug, getPostContext, getPosts, getPostsBySlugs } from "$lib/data/posts";
import { getProjectsBySlugs } from "$lib/data/projects";
import { error } from "@sveltejs/kit";

export const prerender = true;

export async function entries() {
  const posts = getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function load({ params }) {
  try {
    const { previous, next, postNumber } = getPostContext(params.slug);
    const post = await import(`@posts/${postNumber}.${params.slug}.md`);
    const relatedPosts = getPostsBySlugs(post.metadata.relatedPosts).filter(
      (related) => related.slug !== params.slug,
    );
    const relatedProjects = getProjectsBySlugs(post.metadata.relatedProjects);

    return {
      content: post.default,
      meta: post.metadata,
      cover: getPostBySlug(params.slug)?.cover ?? null,
      coverLight: getPostBySlug(params.slug)?.coverLight ?? null,
      slug: params.slug,
      previous,
      next,
      relatedPosts,
      relatedProjects,
    };
  } catch {
    throw error(404, `Post not found: ${params.slug}`);
  }
}
