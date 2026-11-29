import { ogFonts } from "$lib/components/og/fonts.server";
import OgProject from "$lib/components/og/OgProject.svelte";
import { getProjectBySlug, getProjects, techNames } from "$lib/data/projects";
import { ImageResponse } from "@ethercorps/sveltekit-og";

export const GET = async ({ params }) => {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    return new Response("Not found", { status: 404 });
  }

  return new ImageResponse(
    OgProject,
    {
      width: 1200,
      height: 630,
      fonts: await ogFonts(),
    },
    {
      title: project.title,
      description: project.description,
      tech: techNames(project.tech),
      github: project.github || "",
      createdAt: project.createdAt,
    },
  );
};

export function entries() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export const prerender = true;
