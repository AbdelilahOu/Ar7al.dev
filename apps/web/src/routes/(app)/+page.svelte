<script lang="ts">
  import ContactLinks from "$lib/components/ContactLinks.svelte";
  import ExperienceRow from "$lib/components/ExperienceRow.svelte";
  import GithubGraph from "$lib/components/GithubGraph.svelte";
  import PostRow from "$lib/components/PostRow.svelte";
  import ProjectRow from "$lib/components/ProjectRow.svelte";
  import SkillList from "$lib/components/SkillList.svelte";
  import type { Experience } from "$lib/data/experiences";
  import type { Project } from "$lib/data/projects";
  import { SITE_ORIGIN } from "$lib/site";
  import type { ContributionData, Post } from "$lib/types";

  let props: {
    data: {
      experiences: Experience[];
      featuredProjects: Project[];
      latestPosts: Post[];
      githubContributions: ContributionData | null;
      year: number;
    };
  } = $props();

  const title = "Abdelilah Ouaadouch - Senior Go & TypeScript Backend Engineer";
  const description =
    "Senior Go and TypeScript backend engineer with 3+ years of experience building production APIs, event-driven systems, MCP developer tools, and cross-platform apps.";
  const url = `${SITE_ORIGIN}/`;
  const image = `${SITE_ORIGIN}/social.png`;
  const personId = `${SITE_ORIGIN}#person`;
  const websiteId = `${SITE_ORIGIN}#website`;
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
  const tools = ["Docker", "Git", "GitHub", "Postman"];
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={url} />
  <link
    rel="alternate"
    type="application/rss+xml"
    title="Abdelilah Ouaadouch's Blog"
    href={`${SITE_ORIGIN}/rss.xml`}
  />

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
        description: description,
        email: "mailto:abdelilah4dev@gmail.com",
        url: url,
        image: image,
        sameAs: [
          "https://www.linkedin.com/in/ar7al/",
          "https://github.com/AbdelilahOu",
          "https://x.com/Abdelilah4dev",
        ],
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
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: "Abdelilah Ouaadouch - Senior Go Backend Engineer Portfolio",
        url: url,
        description:
          "Portfolio and technical blog of Abdelilah Ouaadouch, a senior Go and TypeScript backend engineer building APIs, MCP servers, and backend systems.",
        publisher: {
          "@id": personId,
        },
      },
      {
        "@type": "ProfilePage",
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
          "@id": personId,
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: image,
        },
      },
    ],
  })}</script>`}
</svelte:head>

<section class="space-y-4">
  <h1 class="font-display text-5xl italic text-ink md:text-6xl">
    Abdelilah Ouaadouch
    <span class="mt-1 block font-mono text-xl not-italic normal-case text-ink-soft md:text-2xl">
      Senior Backend Engineer
    </span>
  </h1>
  <p class="text-base text-ink-soft md:text-lg">
    I've spent over 3 years building and running backend systems end to end in Go and TypeScript,
    plus cross-platform desktop and mobile apps. Recently I've been shipping
    <a
      href="/projects/attijariflare"
      class="text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-ink-mute"
    >
      AttijariFlare</a
    >,
    <a
      href="/projects/dbmcp"
      class="text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-ink-mute"
    >
      DBMcp</a
    >, and
    <a
      href="/projects/mahalli"
      class="text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-ink-mute"
    >
      Mahalli</a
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
      <a
        href="/hire-me"
        class="group inline-flex items-center gap-2.5 text-ink-soft transition-colors hover:text-ink"
      >
        <span class="relative flex size-2 shrink-0" aria-hidden="true">
          <span
            class="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75 motion-reduce:animate-none"
          ></span>
          <span class="relative inline-flex size-2 rounded-full bg-accent"></span>
        </span>
        <span
          class="underline decoration-line underline-offset-4 transition-colors group-hover:decoration-ink-mute"
        >
          Open to new opportunities · Morocco or remote
        </span>
      </a>
    </p>
  </div>
</section>

<div class="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-4">
  <section class="space-y-4">
    <h2 class="font-display text-3xl italic text-ink md:text-4xl">Contact</h2>
    <ContactLinks />
  </section>

  <section class="flex flex-col gap-4">
    <h2 class="font-display text-3xl italic text-ink md:text-4xl">GitHub Activity</h2>
    <div class="h-28 md:h-auto md:flex-1">
      <GithubGraph data={props.data.githubContributions} year={props.data.year} />
    </div>
  </section>
</div>

<section class="space-y-6">
  <div class="flex items-center justify-between">
    <h2 class="font-display text-3xl italic text-ink md:text-4xl">Experience</h2>
    <a href="/career" class="text-sm text-ink-soft transition-colors hover:text-ink">
      View all {"->"}
    </a>
  </div>
  <ul class="group/list space-y-8">
    {#each props.data.experiences as experience}
      <li><ExperienceRow {experience} /></li>
    {/each}
  </ul>
</section>

<section class="space-y-6">
  <div class="flex items-center justify-between">
    <h2 class="font-display text-3xl italic text-ink md:text-4xl">Featured Projects</h2>
    <a href="/projects" class="text-sm text-ink-soft transition-colors hover:text-ink">
      View all {"->"}
    </a>
  </div>
  <ul class="group/list space-y-8">
    {#each props.data.featuredProjects as project}
      <li><ProjectRow {project} showImage /></li>
    {/each}
  </ul>
</section>

<section class="space-y-6">
  <div class="flex items-center justify-between">
    <h2 class="font-display text-3xl italic text-ink md:text-4xl">Latest Posts</h2>
    <a href="/blog" class="text-sm text-ink-soft transition-colors hover:text-ink">
      View all {"->"}
    </a>
  </div>
  {#if props.data.latestPosts.length > 0}
    <ul class="group/list space-y-8">
      {#each props.data.latestPosts as post}
        <li><PostRow {post} showImage /></li>
      {/each}
    </ul>
  {:else}
    <p class="text-sm text-ink-soft">No blog posts yet. Check back soon!</p>
  {/if}
</section>

<section class="space-y-6">
  <h2 class="font-display text-3xl italic text-ink md:text-4xl">Skills</h2>
  <SkillList label="Languages" skills={languages} />
  <SkillList label="Frameworks" skills={frameworks} />
  <SkillList label="Tools" skills={tools} />
</section>
