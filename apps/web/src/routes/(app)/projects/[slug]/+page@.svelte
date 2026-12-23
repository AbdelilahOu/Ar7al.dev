<script lang="ts">
  import ActionLink from "$lib/components/ActionLink.svelte";
  import BackLink from "$lib/components/BackLink.svelte";
  import RelatedLinks, { type RelatedItem } from "$lib/components/RelatedLinks.svelte";
  import SignOff from "$lib/components/SignOff.svelte";
  import TechList from "$lib/components/TechList.svelte";
  import TechUsageList from "$lib/components/TechUsageList.svelte";
  import ThemedImage from "$lib/components/ThemedImage.svelte";
  import type { Project, ProjectMetadata } from "$lib/data/projects";
  import { techNames } from "$lib/format";
  import {
    breadcrumbNode,
    OG_IMAGE_HEIGHT,
    OG_IMAGE_TYPE,
    OG_IMAGE_WIDTH,
    PERSON_ID,
    personNode,
    SITE_NAME,
    SITE_ORIGIN,
    SITE_TWITTER,
    WEBSITE_ID,
    websiteNode,
  } from "$lib/site";
  import type { Post } from "$lib/types";
  import type { Picture } from "@sveltejs/enhanced-img";
  import type { Component } from "svelte";

  let props: {
    data: {
      content: Component;
      meta: ProjectMetadata;
      cover: Picture | null;
      coverLight: Picture | null;
      slug: string;
      relatedPosts: Post[];
      relatedProjects: Project[];
    };
  } = $props();

  let meta = $derived(props.data.meta);
  let url = $derived(`${SITE_ORIGIN}/projects/${props.data.slug}`);
  let image = $derived(`${SITE_ORIGIN}/projects/${props.data.slug}/social.png`);
  let imageAlt = $derived(meta.imageAlt ?? `${meta.title} — software project by ${SITE_NAME}`);
  let coverImage = $derived(
    props.data.cover && {
      "@type": "ImageObject",
      url: `${SITE_ORIGIN}${props.data.cover.img.src}`,
      width: props.data.cover.img.w,
      height: props.data.cover.img.h,
      caption: meta.imageAlt ?? `Screenshot of ${meta.title}`,
    },
  );
  let title = $derived(meta.seoTitle ?? `${meta.title} | Ar7al`);
  let description = $derived(meta.seoDescription ?? meta.description);
  let keywords = $derived(
    meta.seoKeywords && meta.seoKeywords.length > 0 ? meta.seoKeywords : techNames(meta.tech),
  );
  let webpageId = $derived(`${url}#webpage`);
  let breadcrumbId = $derived(`${url}#breadcrumb`);
  let projectId = $derived(`${url}#software`);
  let created = $derived(
    new Date(meta.createdAt).toLocaleDateString("en-US", { month: "long", year: "numeric" }),
  );
  let relatedItems = $derived<RelatedItem[]>(
    [
      ...props.data.relatedProjects.map((project) => ({
        href: `/projects/${project.slug}`,
        title: project.title,
        description: project.description,
        kind: "Project" as const,
        date: project.createdAt,
      })),
      ...props.data.relatedPosts.map((post) => ({
        href: `/blog/${post.slug}`,
        title: post.title,
        description: post.description,
        kind: "Article" as const,
        date: post.date,
      })),
    ].slice(0, 2),
  );
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={url} />

  <meta property="og:type" content="website" />
  <meta property="og:url" content={url} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:image" content={image} />
  <meta property="og:image:type" content={OG_IMAGE_TYPE} />
  <meta property="og:image:width" content={String(OG_IMAGE_WIDTH)} />
  <meta property="og:image:height" content={String(OG_IMAGE_HEIGHT)} />
  <meta property="og:image:alt" content={imageAlt} />
  <meta property="og:site_name" content={SITE_NAME} />
  <meta property="og:locale" content="en_US" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:site" content={SITE_TWITTER} />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={image} />
  <meta name="twitter:image:alt" content={imageAlt} />
  <meta name="twitter:creator" content={SITE_TWITTER} />

  {@html `<${"script"} type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      personNode(),
      websiteNode(),
      {
        "@type": meta.github
          ? ["SoftwareApplication", "SoftwareSourceCode"]
          : "SoftwareApplication",
        "@id": projectId,
        name: meta.title,
        description,
        ...(coverImage && { image: coverImage, screenshot: coverImage }),
        applicationCategory: meta.applicationCategory ?? "DeveloperApplication",
        operatingSystem: meta.operatingSystem ?? "Cross-platform",
        url,
        inLanguage: "en",
        author: {
          "@id": PERSON_ID,
        },
        creator: {
          "@id": PERSON_ID,
        },
        dateCreated: meta.createdAt,
        ...(meta.updatedAt ? { dateModified: meta.updatedAt } : {}),
        programmingLanguage: techNames(meta.tech),
        keywords,
        ...(meta.github ? { codeRepository: meta.github } : {}),
        ...(meta.web ? { sameAs: [meta.web] } : {}),
      },
      {
        "@type": "WebPage",
        "@id": webpageId,
        name: title,
        description,
        url,
        inLanguage: "en",
        isPartOf: {
          "@id": WEBSITE_ID,
        },
        about: {
          "@id": PERSON_ID,
        },
        mainEntity: {
          "@id": projectId,
        },
        breadcrumb: {
          "@id": breadcrumbId,
        },
        primaryImageOfPage: coverImage ?? {
          "@type": "ImageObject",
          url: image,
          width: OG_IMAGE_WIDTH,
          height: OG_IMAGE_HEIGHT,
        },
      },
      breadcrumbNode(breadcrumbId, [
        { name: "Projects", item: `${SITE_ORIGIN}/projects` },
        { name: meta.title, item: url },
      ]),
    ],
  })}</script>`}
</svelte:head>

<div class="min-h-screen w-full bg-page px-4 pb-8">
  <div class="m-auto w-full max-w-3xl">
    <BackLink href="/projects" label="Projects" />

    <main class="space-y-12">
      <header class="space-y-4">
        <h1
          class="w-fit font-display text-4xl leading-tight italic text-ink md:text-5xl"
          style:view-transition-name="project-{props.data.slug}"
        >
          {meta.title}
        </h1>
        {#if props.data.cover}
          <div style:view-transition-name="project-{props.data.slug}-image">
            <ThemedImage
              src={props.data.cover}
              light={props.data.coverLight}
              alt={meta.imageAlt ?? `Screenshot of ${meta.title}`}
              class="h-auto w-full rounded-md border border-line"
              eager
            />
          </div>
        {/if}
        <p class="text-sm text-ink-mute">
          {#if meta.label}{meta.label} ·
          {/if}<time datetime={meta.createdAt}>{created}</time>
        </p>
        <div class="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 pt-2">
          {#if meta.tech?.length}
            <TechList tech={techNames(meta.tech).slice(0, 6)} />
          {/if}
          {#if meta.github || meta.web}
            <div class="flex items-center gap-5">
              {#if meta.github}
                <ActionLink href={meta.github}>GitHub</ActionLink>
              {/if}
              {#if meta.web}
                <ActionLink href={meta.web}>Live demo</ActionLink>
              {/if}
            </div>
          {/if}
        </div>
      </header>

      <article class="project-body">
        <props.data.content />
      </article>

      {#if meta.tech?.length}
        <section class="space-y-8">
          <h2 class="font-display text-3xl italic text-ink md:text-4xl">Built with</h2>
          <TechUsageList tech={meta.tech} />
        </section>
      {/if}

      <RelatedLinks heading="Related articles & projects" items={relatedItems} />
    </main>

    <footer class="mt-12 border-t border-line pt-10">
      <SignOff message="Thanks for checking this out." />
    </footer>
  </div>
</div>
