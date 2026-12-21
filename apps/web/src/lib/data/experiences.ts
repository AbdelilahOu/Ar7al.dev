import type { NumberedItem } from "$lib/components/NumberedList.svelte";

export interface ExperienceMetadata {
  title: string;
  seoTitle?: string;
  company: string;
  companyWebsite?: string;
  companyUrl?: string;
  logo?: string;
  logoMono?: boolean;
  type: "Full-time" | "Part-time" | "Contract" | "Internship";
  description: string;
  seoDescription?: string;
  startDate: string;
  endDate: string | null;
  updatedAt?: string;
  location: string;
  locationType: "Remote" | "Hybrid" | "On-site";
  technologies: string[];
  intro?: string;
  work?: NumberedItem[];
  takeaway?: string;
  published: boolean;
}

export interface Experience extends ExperienceMetadata {
  slug: string;
}

export function getExperiences(): Experience[] {
  const paths = import.meta.glob<ExperienceMetadata>("/src/content/career/*.md", {
    eager: true,
    import: "metadata",
  });

  const experiences: Experience[] = [];

  for (const path in paths) {
    const metadata = paths[path];
    const slug = path.split("/").pop()?.replace(".md", "") ?? "";

    if (metadata && slug && metadata.published) {
      experiences.push({
        ...metadata,
        endDate: metadata.endDate ?? null,
        slug,
      });
    }
  }

  return experiences.sort(
    (a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime(),
  );
}

export function getLatestExperiences(count: number): Experience[] {
  return getExperiences().slice(0, count);
}

export function getAdjacentExperiences(slug: string): {
  previous: Experience | null;
  next: Experience | null;
} {
  const experiences = getExperiences();
  const index = experiences.findIndex((experience) => experience.slug === slug);

  if (index === -1) {
    return { previous: null, next: null };
  }

  return {
    previous: experiences[index + 1] ?? null,
    next: experiences[index - 1] ?? null,
  };
}

export function getExperienceBySlug(slug: string): Experience | undefined {
  return getExperiences().find((e) => e.slug === slug);
}

export { calculateDuration, formatDateRange } from "$lib/format";
