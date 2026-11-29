import { ogFonts } from "$lib/components/og/fonts.server";
import OgCareer from "$lib/components/og/OgCareer.svelte";
import { formatDateRange, getExperiences } from "$lib/data/experiences";
import { ImageResponse } from "@ethercorps/sveltekit-og";

export const GET = async () => {
  return new ImageResponse(
    OgCareer,
    {
      width: 1200,
      height: 630,
      fonts: await ogFonts(),
    },
    {
      roles: getExperiences().map((e) => ({
        company: e.company,
        title: e.title,
        dates: formatDateRange(e.startDate, e.endDate),
        logo: e.logo,
      })),
    },
  );
};

export const prerender = true;
