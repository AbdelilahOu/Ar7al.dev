import { ogFonts } from "$lib/components/og/fonts.server";
import OgHireMe from "$lib/components/og/OgHireMe.svelte";
import { ImageResponse } from "@ethercorps/sveltekit-og";

export const GET = async () => {
  return new ImageResponse(OgHireMe, {
    width: 1200,
    height: 630,
    fonts: await ogFonts(),
  });
};

export const prerender = true;
