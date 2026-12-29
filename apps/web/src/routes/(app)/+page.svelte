<script lang="ts">
  import ContactLinks from "$lib/components/ContactLinks.svelte";
  import ExperienceRow from "$lib/components/ExperienceRow.svelte";
  import GithubGraph from "$lib/components/GithubGraph.svelte";
  import PostRow from "$lib/components/PostRow.svelte";
  import ProjectRow from "$lib/components/ProjectRow.svelte";
  import SkillList from "$lib/components/SkillList.svelte";
  import type { Experience } from "$lib/data/experiences";
  import type { Project } from "$lib/data/projects";
  import {
    OG_IMAGE_HEIGHT,
    OG_IMAGE_TYPE,
    OG_IMAGE_WIDTH,
    PERSON_ID,
    personNode,
    SITE_HOME_URL,
    SITE_NAME,
    SITE_ORIGIN,
    SITE_TWITTER,
    WEBSITE_ID,
    websiteNode,
  } from "$lib/site";
  import type { Post } from "$lib/types";

  let props: {
    data: {
      experiences: Experience[];
      featuredProjects: Project[];
      latestPosts: Post[];
      year: number;
    };
  } = $props();

  const title = "Abdelilah Ouaadouch | Senior Go & TypeScript Engineer";
  const description =
    "Senior Go and TypeScript backend engineer building production APIs, event-driven systems, MCP developer tools, and cross-platform apps.";
  const url = SITE_HOME_URL;
  const image = `${SITE_ORIGIN}/social.png`;
  const imageAlt = "Abdelilah Ouaadouch — Senior Backend Engineer portfolio card";
  const webpageId = `${url}#webpage`;

  const languages = ["Go", "Rust", "TypeScript", "JavaScript", "HTML", "CSS"];
  const frameworks = [
    "Next.js",
    "Tauri",
    "Hono.js",
    "Nuxt.js",
    "Gin",
    "Chi",
    "Actix",
    "Express.js",
    "Tailwind CSS",
  ];
  const dataAndCloud = ["PostgreSQL", "MySQL", "SQLite", "Kafka", "Cloudflare Workers", "MCP"];
  const tools = ["Docker", "Git", "GitHub", "Postman"];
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
      personNode({
        description,
        knowsAbout: [
          "Go",
          "Golang",
          "Go Concurrency",
          "TypeScript",
          "Rust",
          "Backend Development",
          "Model Context Protocol (MCP)",
          "Event-Driven Architecture",
          "Kafka",
          "Cross-platform Apps",
          "Next.js",
          "Hono.js",
          "Gin",
          "Cloudflare Workers",
          "Docker",
          "Tauri",
          "PostgreSQL",
          "MySQL",
          "SQLite",
        ],
      }),
      websiteNode(
        "Portfolio and technical blog of Abdelilah Ouaadouch, a senior Go and TypeScript backend engineer building APIs, MCP servers, and backend systems.",
      ),
      {
        "@type": "ProfilePage",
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
          "@id": PERSON_ID,
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: image,
          width: OG_IMAGE_WIDTH,
          height: OG_IMAGE_HEIGHT,
        },
      },
    ],
  })}</script>`}
</svelte:head>

<section class="space-y-phi-sm">
  <h1 class="font-display text-4xl font-bold tracking-tight text-ink md:text-5xl">
    Abdelilah Ouaadouch
    <span
      class="mt-1 block font-mono text-xl font-normal tracking-normal normal-case text-ink-soft md:text-2xl"
    >
      Senior Backend Engineer
    </span>
  </h1>
  <p class="text-base text-ink-soft md:text-lg">
    I've spent over 3 years building and running backend systems end to end in Go and TypeScript,
    plus cross-platform desktop and mobile apps. Recently I've been shipping
    <a
      href="/projects/runering"
      class="text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-ink-mute"
    >
      RuneRing</a
    >,
    <a
      href="/projects/juryrigg"
      class="text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-ink-mute"
    >
      Juryrigg</a
    >, and
    <a
      href="/projects/attijariflare"
      class="text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-ink-mute"
    >
      AttijariFlare</a
    >.
  </p>
  <div class="space-y-1.5 text-sm text-ink-soft md:text-base">
    <p>
      Currently working at
      <a
        href="https://dev-up.io/"
        target="_blank"
        rel="noopener noreferrer"
        class="text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-ink-mute"
      >
        DEV-UP</a
      >.
    </p>
    <p>
      Open to new opportunities ·
      <a
        href="/hire-me"
        class="text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-ink-mute"
      >
        <span class="transition-colors group-hover:text-ink">Morocco or remote</span>
        <span
          aria-hidden="true"
          class="inline-block text-ink-mute transition-[color,transform] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
        >
          ↗
        </span>
      </a>
    </p>
  </div>
</section>

<div class="grid grid-cols-1 gap-phi-xl md:grid-cols-2 md:gap-phi-lg">
  <section class="space-y-phi-md">
    <h2 class="font-display text-2xl font-semibold tracking-tight text-ink md:text-3xl">Contact</h2>
    <ContactLinks />
  </section>

  <section class="flex flex-col gap-phi-md">
    <h2 class="font-display text-2xl font-semibold tracking-tight text-ink md:text-3xl">
      GitHub Activity
    </h2>
    <div class="h-28 md:h-auto md:flex-1">
      <GithubGraph year={props.data.year} />
    </div>
  </section>
</div>

<section class="space-y-phi-md">
  <div class="flex items-center justify-between">
    <h2 class="font-display text-2xl font-semibold tracking-tight text-ink md:text-3xl">
      Experience
    </h2>
    <a href="/career" class="text-sm text-ink-soft transition-colors hover:text-ink">
      All experience {"->"}
    </a>
  </div>
  <ul class="group/list space-y-phi-lg">
    {#each props.data.experiences as experience}
      <li><ExperienceRow {experience} /></li>
    {/each}
  </ul>
</section>

<section class="space-y-phi-md">
  <div class="flex items-center justify-between">
    <h2 class="font-display text-2xl font-semibold tracking-tight text-ink md:text-3xl">
      Featured Projects
    </h2>
    <a href="/projects" class="text-sm text-ink-soft transition-colors hover:text-ink">
      All projects {"->"}
    </a>
  </div>
  <ul class="group/list space-y-phi-lg">
    {#each props.data.featuredProjects as project}
      <li><ProjectRow {project} showImage /></li>
    {/each}
  </ul>
</section>

<section class="space-y-phi-md">
  <div class="flex items-center justify-between">
    <h2 class="font-display text-2xl font-semibold tracking-tight text-ink md:text-3xl">
      Latest Posts
    </h2>
    <a href="/blog" class="text-sm text-ink-soft transition-colors hover:text-ink">
      All posts {"->"}
    </a>
  </div>
  {#if props.data.latestPosts.length > 0}
    <ul class="group/list space-y-phi-lg">
      {#each props.data.latestPosts as post}
        <li><PostRow {post} showImage /></li>
      {/each}
    </ul>
  {:else}
    <p class="text-sm text-ink-soft">No blog posts yet. Check back soon!</p>
  {/if}
</section>

<section class="space-y-phi-md">
  <h2 class="font-display text-2xl font-semibold tracking-tight text-ink md:text-3xl">Skills</h2>
  <div class="space-y-phi-sm">
    <SkillList label="Languages" skills={languages} />
    <SkillList label="Frameworks" skills={frameworks} />
    <SkillList label="Data & Cloud" skills={dataAndCloud} />
    <SkillList label="Tools" skills={tools} />
  </div>
</section>
