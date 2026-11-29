import { ogFonts } from "$lib/components/og/fonts.server";
import OgHome from "$lib/components/og/OgHome.svelte";
import { ImageResponse } from "@ethercorps/sveltekit-og";

export const GET = async () => {
  return new ImageResponse(
    OgHome,
    {
      width: 1200,
      height: 630,
      fonts: await ogFonts(),
    },
    {},
  );
};

export const prerender = true;
