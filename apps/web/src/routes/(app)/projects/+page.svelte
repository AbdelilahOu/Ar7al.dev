<script lang="ts">
  import InlineLink from "$lib/components/InlineLink.svelte";
  import ProjectRow from "$lib/components/ProjectRow.svelte";
  import type { Project } from "$lib/data/projects";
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
    SOCIAL_URLS,
    WEBSITE_ID,
    websiteNode,
  } from "$lib/site";

  let props: { data: { projects: Project[] } } = $props();

  const title = "Go, Rust & TypeScript Projects | Abdelilah Ouaadouch";
  const description =
    "Open-source and personal software projects: a cross-platform desktop radial menu, Cloudflare Workers auto-fix agent, Go database MCP server, finance tracker, and local-first Tauri app.";
  const url = `${SITE_ORIGIN}/projects`;
  const image = `${SITE_ORIGIN}/projects/social.png`;
  const imageAlt = "Software projects built by Abdelilah Ouaadouch in Go, Rust, and TypeScript";
  const webpageId = `${url}#webpage`;
  const breadcrumbId = `${url}#breadcrumb`;
  const projectItems = $derived(
    props.data.projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${SITE_ORIGIN}/projects/${project.slug}`,
      item: {
        "@type": "SoftwareSourceCode",
        "@id": `${SITE_ORIGIN}/projects/${project.slug}#software`,
        name: project.title,
        description: project.seoDescription ?? project.description,
        url: `${SITE_ORIGIN}/projects/${project.slug}`,
        dateCreated: project.createdAt,
        programmingLanguage: techNames(project.tech),
        ...(project.github ? { codeRepository: project.github } : {}),
        ...(project.web ? { sameAs: [project.web] } : {}),
      },
    })),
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
        "@type": "ItemList",
        "@id": `${url}#project-list`,
        itemListElement: projectItems,
      },
      {
        "@type": "CollectionPage",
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
          "@id": `${url}#project-list`,
        },
        breadcrumb: {
          "@id": breadcrumbId,
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: image,
          width: OG_IMAGE_WIDTH,
          height: OG_IMAGE_HEIGHT,
        },
      },
      breadcrumbNode(breadcrumbId, [{ name: "Projects", item: url }]),
    ],
  })}</script>`}
</svelte:head>

<header class="space-y-phi-sm">
  <h1 class="font-display text-4xl font-bold tracking-tight text-ink md:text-5xl">
    Projects
    <span
      class="mt-1 block font-mono text-xl font-normal tracking-normal normal-case text-ink-soft md:text-2xl"
    >
      Software I've Built
    </span>
  </h1>
  <p class="text-base text-ink-soft md:text-lg">
    A collection of projects spanning cross-platform apps, web platforms, and developer tools. Built
    with Go, Rust, TypeScript, and modern frameworks.
  </p>
</header>

<section class="space-y-phi-md">
  <h2 class="font-display text-2xl font-semibold tracking-tight text-ink md:text-3xl">
    Selected Work
  </h2>

  {#if props.data.projects.length > 0}
    <ul class="group/list space-y-phi-lg">
      {#each props.data.projects as project, index}
        <li><ProjectRow {project} showImage={index === 0} eagerImage={index === 0} /></li>
      {/each}
    </ul>

    <p class="mt-phi-lg text-sm text-ink-mute">
      Want to see more? Check out my <InlineLink href={SOCIAL_URLS.github}>GitHub</InlineLink> for additional
      projects and experiments.
    </p>
  {:else}
    <div class="space-y-2 text-sm">
      <p class="text-ink-soft">No projects yet. Check back soon for new additions.</p>
      <p class="text-ink-mute">
        In the meantime, check out my <InlineLink href={SOCIAL_URLS.github}>GitHub</InlineLink> for code
        and projects.
      </p>
    </div>
  {/if}
</section>
