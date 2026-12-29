<script lang="ts">
  import HoverArrow from "$lib/components/HoverArrow.svelte";
  import TechList from "$lib/components/TechList.svelte";
  import ThemedImage from "$lib/components/ThemedImage.svelte";
  import type { Project } from "$lib/data/projects";
  import { techNames } from "$lib/format";

  interface Props {
    project: Project;
    showImage?: boolean;
    eagerImage?: boolean;
  }

  let { project, showImage = false, eagerImage = false }: Props = $props();

  let created = $derived(
    new Date(project.createdAt).toLocaleDateString("en-US", { month: "short", year: "numeric" }),
  );
  let metaLine = $derived(project.label ? `${project.label} · ${created}` : created);
  let cardTech = $derived(techNames(project.tech).slice(0, 5));
</script>

<a
  href="/projects/{project.slug}"
  title="{project.title} - {project.description}"
  class="group block transition-opacity duration-300 group-hover/list:opacity-40 hover:opacity-100"
>
  <div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
    <div class="flex items-center gap-3">
      {#if project.iconImage}
        <ThemedImage
          src={project.iconImage}
          alt=""
          sizes="28px"
          class="size-6 shrink-0 sm:size-7"
        />
      {/if}
      <h3
        class="text-xl leading-snug text-ink sm:text-2xl"
        style:view-transition-name="project-{project.slug}"
      >
        {project.title}
      </h3>
      <HoverArrow />
    </div>
    <p class="text-xs whitespace-nowrap text-ink-mute tabular-nums sm:text-sm">
      {metaLine}
    </p>
  </div>

  {#if showImage && project.cover}
    <div
      class="mt-phi-sm w-full max-w-xl overflow-hidden rounded-xs border border-line"
      style:view-transition-name="project-{project.slug}-image"
    >
      <ThemedImage
        src={project.cover}
        light={project.coverLight}
        alt={project.imageAlt ?? `Screenshot of ${project.title}`}
        sizes="(min-width: 38rem) 36rem, calc(100vw - 2rem)"
        class="h-auto w-full transition-transform duration-500 group-hover:scale-[1.015]"
        eager={eagerImage}
      />
    </div>
  {/if}

  <p class="mt-phi-xs max-w-xl text-[15px] leading-6 text-ink-soft">{project.description}</p>

  {#if cardTech.length > 0}
    <div class="mt-phi-xs">
      <TechList tech={cardTech} size="sm" />
    </div>
  {/if}
</a>
