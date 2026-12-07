<script lang="ts">
  import InlineLink from "$lib/components/InlineLink.svelte";
  import ProjectRow from "$lib/components/ProjectRow.svelte";
  import { type Project, techNames } from "$lib/data/projects";
  import { SITE_ORIGIN } from "$lib/site";

  let props: { data: { projects: Project[] } } = $props();

  const title = "Go, Rust & TypeScript Projects | Abdelilah Ouaadouch";
  const description =
    "Open-source and personal software projects including a Go database MCP server, Cloudflare Workers personal finance tracker, and local-first Tauri business software.";
  const url = `${SITE_ORIGIN}/projects`;
  const image = `${SITE_ORIGIN}/projects/social.png`;
  const personId = `${SITE_ORIGIN}#person`;
  const websiteId = `${SITE_ORIGIN}#website`;
  const webpageId = `${url}#webpage`;
  const breadcrumbId = `${url}#breadcrumb`;
  const projectItems = props.data.projects.map((project, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "SoftwareSourceCode",
      "@id": `${SITE_ORIGIN}/projects/${project.slug}#software`,
      name: project.title,
      description: project.description,
      url: `${SITE_ORIGIN}/projects/${project.slug}`,
      dateCreated: project.createdAt,
      programmingLanguage: techNames(project.tech),
      ...(project.github ? { codeRepository: project.github } : {}),
      ...(project.web ? { sameAs: [project.web] } : {}),
    },
  }));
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
  <meta property="og:site_name" content="Abdelilah Ouaadouch" />
  <meta property="og:locale" content="en_US" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:site" content="@Abdelilah4dev" />
  <meta name="twitter:url" content={url} />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={image} />
  <meta name="twitter:creator" content="@Abdelilah4dev" />

  {@html `<${"script"} type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: "Abdelilah Ouaadouch",
        alternateName: "Ar7al",
        jobTitle: "Senior Backend Engineer",
        url: `${SITE_ORIGIN}`,
        image: `${SITE_ORIGIN}/social.png`,
        sameAs: [
          "https://www.linkedin.com/in/ar7al/",
          "https://github.com/AbdelilahOu",
          "https://x.com/Abdelilah4dev",
        ],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: "Abdelilah Ouaadouch - Senior Backend Engineer Portfolio",
        url: `${SITE_ORIGIN}`,
        publisher: {
          "@id": personId,
        },
      },
      {
        "@type": "ItemList",
        "@id": `${url}#project-list`,
        itemListElement: projectItems,
      },
      {
        "@type": "CollectionPage",
        "@id": webpageId,
        name: title,
        description: description,
        url: url,
        isPartOf: {
          "@id": websiteId,
        },
        about: {
          "@id": personId,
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
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_ORIGIN}`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: url,
          },
        ],
      },
    ],
  })}</script>`}
</svelte:head>

<header class="space-y-4">
  <h1 class="font-display text-5xl italic text-ink md:text-6xl">
    Projects
    <span class="mt-1 block font-mono text-xl not-italic normal-case text-ink-soft md:text-2xl">
      Software I've Built
    </span>
  </h1>
  <p class="text-base text-ink-soft md:text-lg">
    A collection of projects spanning cross-platform apps, web platforms, and developer tools. Built
    with Go, Rust, TypeScript, and modern frameworks.
  </p>
</header>

<section class="space-y-6">
  <h2 class="font-display text-3xl italic text-ink md:text-4xl">Projects</h2>

  {#if props.data.projects.length > 0}
    <ul class="group/list space-y-8">
      {#each props.data.projects as project, index}
        <li><ProjectRow {project} showImage={index === 0} eagerImage={index === 0} /></li>
      {/each}
    </ul>

    <p class="mt-10 text-sm text-ink-mute">
      Want to see more? Check out my <InlineLink href="https://github.com/AbdelilahOu"
        >GitHub</InlineLink
      > for additional projects and experiments.
    </p>
  {:else}
    <div class="space-y-2 text-sm">
      <p class="text-ink-soft">No projects yet. Check back soon for new additions.</p>
      <p class="text-ink-mute">
        In the meantime, check out my <InlineLink href="https://github.com/AbdelilahOu"
          >GitHub</InlineLink
        > for code and projects.
      </p>
    </div>
  {/if}
</section>
