import { ogFonts } from "$lib/components/og/fonts.server";
import OgBlogList from "$lib/components/og/OgBlogList.svelte";
import { getLatestPosts } from "$lib/data/posts";
import { ImageResponse } from "@ethercorps/sveltekit-og";

export const GET = async () => {
  return new ImageResponse(
    OgBlogList,
    {
      width: 1200,
      height: 630,
      fonts: await ogFonts(),
    },
    {
      posts: getLatestPosts(3).map(({ title, date }) => ({ title, date })),
    },
  );
};

export const prerender = true;
