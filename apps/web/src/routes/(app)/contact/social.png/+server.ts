import { ogFonts } from "$lib/components/og/fonts.server";
import OgContact from "$lib/components/og/OgContact.svelte";
import { ImageResponse } from "@ethercorps/sveltekit-og";

export const GET = async () => {
  return new ImageResponse(OgContact, {
    width: 1200,
    height: 630,
    fonts: await ogFonts(),
  });
};

export const prerender = true;
