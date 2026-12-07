<script lang="ts">
  import BackLink from "$lib/components/BackLink.svelte";
  import PrevNext from "$lib/components/PrevNext.svelte";
  import RelatedLinks, { type RelatedItem } from "$lib/components/RelatedLinks.svelte";
  import SignOff from "$lib/components/SignOff.svelte";
  import ThemedImage from "$lib/components/ThemedImage.svelte";
  import type { Project } from "$lib/data/projects";
  import { SITE_ORIGIN } from "$lib/site";
  import type { Post, PostMetadata } from "$lib/types";
  import type { Picture } from "@sveltejs/enhanced-img";
  import type { Component } from "svelte";

  let props: {
    data: {
      content: Component;
      meta: PostMetadata;
      cover: Picture | null;
      coverLight: Picture | null;
      slug: string;
      previous: Post | null;
      next: Post | null;
      relatedPosts: Post[];
      relatedProjects: Project[];
    };
  } = $props();

  let meta = $derived(props.data.meta);
  let url = $derived(`${SITE_ORIGIN}/blog/${props.data.slug}`);
  let image = $derived(`${SITE_ORIGIN}/blog/${props.data.slug}/social.png`);
  let coverImage = $derived(
    props.data.cover && {
      "@type": "ImageObject",
      url: `${SITE_ORIGIN}${props.data.cover.img.src}`,
      width: props.data.cover.img.w,
      height: props.data.cover.img.h,
      caption: meta.imageAlt ?? meta.title,
    },
  );
  let title = $derived(`${props.data.meta.title} - Abdelilah Ouaadouch`);
  let description = $derived(meta.seoDescription ?? meta.description);
  let keywords = $derived(
    meta.seoKeywords && meta.seoKeywords.length > 0 ? meta.seoKeywords : meta.tags,
  );
  let personId = $derived(`${SITE_ORIGIN}#person`);
  let websiteId = $derived(`${SITE_ORIGIN}#website`);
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
    })),
    ...props.data.relatedPosts.map((post) => ({
      href: `/blog/${post.slug}`,
      title: post.title,
      description: post.description,
      kind: "Article" as const,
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
  <meta property="og:site_name" content="Abdelilah Ouaadouch" />
  <meta property="og:locale" content="en_US" />
  <meta property="article:published_time" content={meta.date} />
  {#if meta.updatedAt}
    <meta property="article:modified_time" content={meta.updatedAt} />
  {/if}
  <meta property="article:author" content="Abdelilah Ouaadouch" />
  {#each meta.tags as tag}
    <meta property="article:tag" content={tag} />
  {/each}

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
        "@type": "Blog",
        "@id": blogId,
        name: "Abdelilah Ouaadouch's Blog",
        url: `${SITE_ORIGIN}/blog`,
        isPartOf: {
          "@id": websiteId,
        },
        author: {
          "@id": personId,
        },
      },
      {
        "@type": "BlogPosting",
        "@id": postingId,
        headline: meta.title,
        description: description,
        url: url,
        datePublished: meta.date,
        ...(meta.updatedAt ? { dateModified: meta.updatedAt } : {}),
        author: {
          "@id": personId,
        },
        publisher: {
          "@id": personId,
        },
        isPartOf: {
          "@id": blogId,
        },
        mainEntityOfPage: {
          "@id": webpageId,
        },
        image: coverImage ? [coverImage, image] : image,
        keywords: keywords,
      },
      {
        "@type": "WebPage",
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
          "@id": postingId,
        },
        breadcrumb: {
          "@id": breadcrumbId,
        },
        primaryImageOfPage: coverImage ?? {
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
            name: "Blog",
            item: `${SITE_ORIGIN}/blog`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: meta.title,
            item: url,
          },
        ],
      },
    ],
  })}</script>`}
</svelte:head>

<div class="min-h-screen w-full bg-page px-4 pb-8">
  <div class="m-auto w-full max-w-3xl">
    <BackLink href="/blog" label="Blog" />

    <div class="space-y-12">
      <header class="space-y-4">
        <h1
          class="w-fit font-display text-4xl leading-tight italic text-ink md:text-5xl"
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
              class="h-auto w-full rounded-md border border-line"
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

      <footer class="space-y-10 border-t border-line pt-10">
        <PrevNext
          label="More posts"
          previous={props.data.previous && {
            href: `/blog/${props.data.previous.slug}`,
            title: props.data.previous.title,
          }}
          next={props.data.next && {
            href: `/blog/${props.data.next.slug}`,
            title: props.data.next.title,
          }}
        />
        <SignOff message="Thanks for reading." />
      </footer>
    </div>
  </div>
</div>
