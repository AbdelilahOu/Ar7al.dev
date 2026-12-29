import { type ProjectTech, techNames } from "$lib/format";
import type { Picture } from "@sveltejs/enhanced-img";

export { type ProjectTech, techNames };

const images = import.meta.glob<Picture>("/src/content/projects/images/*.{png,jpg,jpeg,webp}", {
  eager: true,
  import: "default",
  query: { enhanced: true },
});

export interface ProjectMetadata {
  title: string;
  label?: string;
  seoTitle?: string;
  description: string;
  seoDescription?: string;
  seoKeywords?: string[];
  applicationCategory?: string;
  operatingSystem?: string;
  tech: ProjectTech[];
  badges?: string[];
  icon?: string;
  image?: string;
  imageAlt?: string;
  github?: string;
  web?: string;
  webLabel?: string;
  createdAt: string;
  updatedAt?: string;
  published: boolean;
  relatedPosts?: string[];
  relatedProjects?: string[];
}

export interface Project extends ProjectMetadata {
  slug: string;
  iconImage: Picture | null;
  cover: Picture | null;
  coverLight: Picture | null;
}

function getCover(image?: string): Picture | null {
  if (!image) return null;
  return images[`/src/content/projects/${image.replace(/^\.\//, "")}`] ?? null;
}

function getLightCover(image?: string): Picture | null {
  return getCover(image?.replace(/(\.[a-z]+)$/i, "-light$1"));
}

export function getProjects(): Project[] {
  const paths = import.meta.glob<ProjectMetadata>("/src/content/projects/*.md", {
    eager: true,
    import: "metadata",
  });

  const projects: Project[] = [];

  for (const path in paths) {
    const metadata = paths[path];
    const slug = path.split("/").pop()?.replace(".md", "") ?? "";

    if (metadata && slug && metadata.published) {
      projects.push({
        ...metadata,
        slug,
        iconImage: getCover(metadata.icon),
        cover: getCover(metadata.image),
        coverLight: getLightCover(metadata.image),
      });
    }
  }

  return projects.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getProjects().find((p) => p.slug === slug);
}

export function getProjectsBySlugs(slugs?: string[]): Project[] {
  if (!slugs || slugs.length === 0) return [];
  const projects = getProjects();
  return slugs
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter((project): project is Project => Boolean(project));
}

export function getLatestProjects(count: number): Project[] {
  return getProjects().slice(0, count);
}
