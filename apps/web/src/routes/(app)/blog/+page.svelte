<script lang="ts">
  import InlineLink from "$lib/components/InlineLink.svelte";
  import PostRow from "$lib/components/PostRow.svelte";
  import SkillList from "$lib/components/SkillList.svelte";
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
  import type { Post } from "$lib/types";

  let props: { data: { posts: Post[] } } = $props();

  const title = "Go, MCP & Backend Blog | Abdelilah Ouaadouch";
  const description =
    "Practical engineering articles on Go concurrency, MCP servers, database driver patterns, TypeScript, and backend architecture.";
  const url = `${SITE_ORIGIN}/blog`;
  const image = `${SITE_ORIGIN}/blog/social.png`;
  const imageAlt = "Abdelilah Ouaadouch's technical blog on Go, MCP, and backend engineering";
  const webpageId = `${url}#webpage`;
  const breadcrumbId = `${url}#breadcrumb`;
  const blogId = `${url}#blog`;
  const blogPosts = $derived(
    props.data.posts.map((post) => ({
      "@type": "BlogPosting",
      "@id": `${SITE_ORIGIN}/blog/${post.slug}#blogposting`,
      headline: post.title,
      description: post.seoDescription ?? post.description,
      datePublished: post.date,
      ...(post.updatedAt ? { dateModified: post.updatedAt } : {}),
      author: {
        "@id": PERSON_ID,
      },
      url: `${SITE_ORIGIN}/blog/${post.slug}`,
      keywords: post.tags,
      inLanguage: "en",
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
        "@type": "Blog",
        "@id": blogId,
        name: "Abdelilah Ouaadouch's Blog",
        description,
        url,
        inLanguage: "en",
        isPartOf: {
          "@id": WEBSITE_ID,
        },
        author: {
          "@id": PERSON_ID,
        },
        blogPost: blogPosts,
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
          "@id": blogId,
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
      breadcrumbNode(breadcrumbId, [{ name: "Blog", item: url }]),
    ],
  })}</script>`}
</svelte:head>

<header class="space-y-phi-sm">
  <h1 class="font-display text-4xl font-bold tracking-tight text-ink md:text-5xl">
    Blog
    <span
      class="mt-1 block font-mono text-xl font-normal tracking-normal normal-case text-ink-soft md:text-2xl"
    >
      Technical Articles & Tutorials
    </span>
  </h1>
  <p class="text-base text-ink-soft md:text-lg">
    Thoughts on Go, Rust, TypeScript, and building software that works. Deep dives into technical
    challenges, tutorials, and lessons learned from real projects.
  </p>
</header>

<section class="space-y-phi-md">
  <h2 class="font-display text-2xl font-semibold tracking-tight text-ink md:text-3xl">
    Latest Articles
  </h2>

  {#if props.data.posts.length > 0}
    <ul class="group/list space-y-phi-lg">
      {#each props.data.posts as post, index}
        <li><PostRow {post} showImage={index === 0} eagerImage={index === 0} /></li>
      {/each}
    </ul>
  {:else}
    <div class="space-y-2 text-sm">
      <p class="text-ink-soft">
        No posts yet. Check back soon for technical articles and tutorials.
      </p>
      <p class="text-ink-mute">
        In the meantime, check out my <InlineLink href={SOCIAL_URLS.github}>GitHub</InlineLink> for code
        and projects.
      </p>
    </div>
  {/if}
</section>

<section class="space-y-phi-md">
  <h2 class="font-display text-2xl font-semibold tracking-tight text-ink md:text-3xl">Topics</h2>
  <SkillList
    skills={[
      "Go/Golang",
      "Go Concurrency",
      "MCP Servers",
      "TypeScript",
      "Rust",
      "Backend Architecture",
      "Developer Tools",
      "Database Systems",
    ]}
  />
</section>
