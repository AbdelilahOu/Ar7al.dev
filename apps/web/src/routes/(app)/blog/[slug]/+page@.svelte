<script lang="ts">
  import BackLink from "$lib/components/BackLink.svelte";
  import RelatedLinks, { type RelatedItem } from "$lib/components/RelatedLinks.svelte";
  import SignOff from "$lib/components/SignOff.svelte";
  import ThemedImage from "$lib/components/ThemedImage.svelte";
  import type { Project } from "$lib/data/projects";
  import {
    breadcrumbNode,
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
  import type { Post, PostMetadata } from "$lib/types";
  import type { Picture } from "@sveltejs/enhanced-img";
  import type { Component } from "svelte";

  let props: {
    data: {
      content: Component;
      meta: PostMetadata;
      cover: Picture | null;
      coverLight: Picture | null;
      wordCount: number;
      slug: string;
      relatedPosts: Post[];
      relatedProjects: Project[];
    };
  } = $props();

  let meta = $derived(props.data.meta);
  let url = $derived(`${SITE_ORIGIN}/blog/${props.data.slug}`);
  let image = $derived(`${SITE_ORIGIN}/blog/${props.data.slug}/social.png`);
  let imageAlt = $derived(meta.imageAlt ?? `${meta.title} — article by ${SITE_NAME}`);
  let coverImage = $derived(
    props.data.cover && {
      "@type": "ImageObject",
      url: `${SITE_ORIGIN}${props.data.cover.img.src}`,
      width: props.data.cover.img.w,
      height: props.data.cover.img.h,
      caption: meta.imageAlt ?? meta.title,
    },
  );
  let title = $derived(meta.seoTitle ?? `${meta.title} | Ar7al`);
  let description = $derived(meta.seoDescription ?? meta.description);
  let keywords = $derived(
    meta.seoKeywords && meta.seoKeywords.length > 0 ? meta.seoKeywords : meta.tags,
  );
  let blogId = $derived(`${SITE_ORIGIN}/blog#blog`);
  let webpageId = $derived(`${url}#webpage`);
  let breadcrumbId = $derived(`${url}#breadcrumb`);
  let postingId = $derived(`${url}#blogposting`);
  let relatedItems = $derived<RelatedItem[]>([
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
  ]);

  function formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={url} />

  <meta property="og:type" content="article" />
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
  <meta property="article:published_time" content={meta.date} />
  {#if meta.updatedAt}
    <meta property="article:modified_time" content={meta.updatedAt} />
  {/if}
  <meta property="article:author" content={SITE_HOME_URL} />
  {#each meta.tags as tag}
    <meta property="article:tag" content={tag} />
  {/each}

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
        url: `${SITE_ORIGIN}/blog`,
        inLanguage: "en",
        isPartOf: {
          "@id": WEBSITE_ID,
        },
        author: {
          "@id": PERSON_ID,
        },
      },
      {
        "@type": "BlogPosting",
        "@id": postingId,
        headline: meta.title,
        description,
        url,
        inLanguage: "en",
        ...(props.data.wordCount > 0 ? { wordCount: props.data.wordCount } : {}),
        ...(meta.tags[0] ? { articleSection: meta.tags[0] } : {}),
        datePublished: meta.date,
        ...(meta.updatedAt ? { dateModified: meta.updatedAt } : {}),
        author: {
          "@id": PERSON_ID,
        },
        publisher: {
          "@id": PERSON_ID,
        },
        isPartOf: {
          "@id": blogId,
        },
        mainEntityOfPage: {
          "@id": webpageId,
        },
        image: coverImage ? [coverImage, image] : image,
        keywords,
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
          "@id": postingId,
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
        { name: "Blog", item: `${SITE_ORIGIN}/blog` },
        { name: meta.title, item: url },
      ]),
    ],
  })}</script>`}
</svelte:head>

<div class="min-h-screen w-full bg-page px-4 pb-phi-lg">
  <div class="m-auto w-full max-w-3xl">
    <BackLink href="/blog" label="Blog" />

    <main class="mt-phi-md space-y-phi-xl md:mt-phi-lg">
      <header class="space-y-phi-sm">
        <h1
          class="w-fit font-display text-3xl font-bold leading-tight tracking-tight text-ink md:text-4xl"
          style:view-transition-name="post-{props.data.slug}"
        >
          {meta.title}
        </h1>
        {#if props.data.cover}
          <div style:view-transition-name="post-{props.data.slug}-image">
            <ThemedImage
              src={props.data.cover}
              light={props.data.coverLight}
              alt={meta.imageAlt ?? meta.title}
              class="h-auto w-full rounded-xs border border-line"
              eager
            />
          </div>
        {/if}
        <p class="text-sm text-ink-mute">
          <time datetime={meta.date}>{formatDate(meta.date)}</time>
          {#if meta.tags.length > 0}
            <span>· {meta.tags.join(" · ")}</span>
          {/if}
        </p>
        <p class="text-lg text-ink-soft">{meta.description}</p>
      </header>

      <article class="prose">
        <props.data.content />
      </article>

      <RelatedLinks heading="Related reading & projects" items={relatedItems} />
    </main>

    <footer class="mt-phi-xl border-t border-line pt-phi-lg">
      <SignOff message="Thanks for reading." />
    </footer>
  </div>
</div>
