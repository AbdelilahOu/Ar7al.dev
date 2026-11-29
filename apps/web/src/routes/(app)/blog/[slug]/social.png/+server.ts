import { ogFonts } from "$lib/components/og/fonts.server";
import OgBlog from "$lib/components/og/OgBlog.svelte";
import { getPostBySlug, getPosts } from "$lib/data/posts";
import { ImageResponse } from "@ethercorps/sveltekit-og";

export const GET = async ({ params }) => {
  try {
    const meta = getPostBySlug(params.slug);
    if (!meta) return new Response("Not found", { status: 404 });

    return new ImageResponse(
      OgBlog,
      {
        width: 1200,
        height: 630,
        fonts: await ogFonts(),
      },
      {
        title: meta.title || "",
        description: meta.description || "",
        date: meta.date || "",
        tags: meta.tags || [],
      },
    );
  } catch (e) {
    console.log(e);
    return new Response("Not found", { status: 404 });
  }
};

export async function entries() {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export const prerender = true;
