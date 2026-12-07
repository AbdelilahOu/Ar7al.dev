import type { Picture } from "@sveltejs/enhanced-img";

import type { Post, PostMetadata } from "../types";

const images = import.meta.glob<Picture>(
  "/src/content/blog-posts/images/covers/*.{png,jpg,jpeg,webp}",
  {
    eager: true,
    import: "default",
    query: { enhanced: true },
  },
);

function getCover(image?: string): Picture | null {
  if (!image) return null;
  return images[`/src/content/blog-posts/${image.replace(/^\.\//, "")}`] ?? null;
}

function getLightCover(image?: string): Picture | null {
  return getCover(image?.replace(/(\.[a-z]+)$/i, "-light$1"));
}

export function getPosts(): Post[] {
  const paths = import.meta.glob<{ metadata: PostMetadata }>("/src/content/blog-posts/*.md", {
    eager: true,
  });

  const posts: Post[] = [];

  for (const path in paths) {
    const file = paths[path];
    const [postNumber, slug] = path.split("/").pop()?.replace(".md", "").split(".") ?? ["", ""];

    if (file && typeof file === "object" && "metadata" in file && slug) {
      const metadata = file.metadata as PostMetadata;

      if (metadata.published) {
        posts.push({
          ...metadata,
          slug,
          postNumber,
          cover: getCover(metadata.image),
          coverLight: getLightCover(metadata.image),
        });
      }
    }
  }

  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPostBySlug(slug: string): Post | undefined {
  return getPosts().find((post) => post.slug === slug);
}

export function getPostsBySlugs(slugs?: string[]): Post[] {
  if (!slugs || slugs.length === 0) return [];
  const posts = getPosts();
  return slugs
    .map((slug) => posts.find((post) => post.slug === slug))
    .filter((post): post is Post => Boolean(post));
}

export function getLatestPosts(count: number): Post[] {
  return getPosts().slice(0, count);
}

type PostContext = {
  previous: Post | null;
  next: Post | null;
  postNumber: string | null;
};

export function getPostContext(slug: string): PostContext {
  const posts = getPosts();
  const index = posts.findIndex((post) => post.slug === slug);

  if (index === -1) {
    return { previous: null, next: null, postNumber: null };
  }

  return {
    previous: posts[index + 1] ?? null,
    next: posts[index - 1] ?? null,
    postNumber: posts[index].postNumber,
  };
}
