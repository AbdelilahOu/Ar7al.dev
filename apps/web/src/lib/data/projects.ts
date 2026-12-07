import type { Picture } from "@sveltejs/enhanced-img";

const images = import.meta.glob<Picture>("/src/content/projects/images/*.{png,jpg,jpeg,webp}", {
  eager: true,
  import: "default",
  query: { enhanced: true },
});

export interface ProjectTech {
  name: string;
  use: string;
}

export interface ProjectMetadata {
  title: string;
  seoTitle?: string;
  description: string;
  seoDescription?: string;
  seoKeywords?: string[];
  tech: ProjectTech[];
  image?: string;
  imageAlt?: string;
  github?: string;
  web?: string;
  createdAt: string;
  updatedAt?: string;
  published: boolean;
  relatedPosts?: string[];
  relatedProjects?: string[];
}

export interface Project extends ProjectMetadata {
  slug: string;
  cover: Picture | null;
  coverLight: Picture | null;
}

export function techNames(tech: ProjectTech[] = []): string[] {
  return tech.map((t) => t.name);
}

function getCover(image?: string): Picture | null {
  if (!image) return null;
  return images[`/src/content/projects/${image.replace(/^\.\//, "")}`] ?? null;
}

function getLightCover(image?: string): Picture | null {
  return getCover(image?.replace(/(\.[a-z]+)$/i, "-light$1"));
}

export function getProjects(): Project[] {
  const paths = import.meta.glob<{ metadata: ProjectMetadata }>("/src/content/projects/*.md", {
    eager: true,
  });

  const projects: Project[] = [];

  for (const path in paths) {
    const file = paths[path];
    const slug = path.split("/").pop()?.replace(".md", "") ?? "";

    if (file && typeof file === "object" && "metadata" in file && slug) {
      const metadata = file.metadata as ProjectMetadata;

      if (metadata.published) {
        projects.push({
          ...metadata,
          slug,
          cover: getCover(metadata.image),
          coverLight: getLightCover(metadata.image),
        });
      }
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

export function getAdjacentProjects(slug: string): {
  previous: Project | null;
  next: Project | null;
} {
  const projects = getProjects();
  const index = projects.findIndex((project) => project.slug === slug);

  if (index === -1) {
    return { previous: null, next: null };
  }

  return {
    previous: projects[index + 1] ?? null,
    next: projects[index - 1] ?? null,
  };
}
