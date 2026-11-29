import { ogFonts } from "$lib/components/og/fonts.server";
import OgProjects from "$lib/components/og/OgProjects.svelte";
import { getLatestProjects, techNames } from "$lib/data/projects";
import { ImageResponse } from "@ethercorps/sveltekit-og";

export const GET = async () => {
  return new ImageResponse(
    OgProjects,
    {
      width: 1200,
      height: 630,
      fonts: await ogFonts(),
    },
    {
      projects: getLatestProjects(3).map(({ title, tech }) => ({ title, tech: techNames(tech) })),
    },
  );
};

export const prerender = true;
