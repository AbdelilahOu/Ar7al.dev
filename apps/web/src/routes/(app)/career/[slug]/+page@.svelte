<script lang="ts">
  import ActionLink from "$lib/components/ActionLink.svelte";
  import BackLink from "$lib/components/BackLink.svelte";
  import CompanyLogo from "$lib/components/CompanyLogo.svelte";
  import NumberedList from "$lib/components/NumberedList.svelte";
  import PrevNext from "$lib/components/PrevNext.svelte";
  import SignOff from "$lib/components/SignOff.svelte";
  import TechList from "$lib/components/TechList.svelte";
  import type { Experience, ExperienceMetadata } from "$lib/data/experiences";
  import { calculateDuration, formatDateRange } from "$lib/format";
  import {
    breadcrumbNode,
    normalizeIsoDate,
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
  import type { Component } from "svelte";

  let props: {
    data: {
      content: Component;
      meta: ExperienceMetadata;
      slug: string;
      previous: Experience | null;
      next: Experience | null;
    };
  } = $props();

  let meta = $derived(props.data.meta);
  let url = $derived(`${SITE_ORIGIN}/career/${props.data.slug}`);
  let image = $derived(`${SITE_ORIGIN}/career/${props.data.slug}/social.png`);
  let imageAlt = $derived(`${meta.title} at ${meta.company} — career experience of ${SITE_NAME}`);
  let title = $derived(meta.seoTitle ?? `${meta.title} at ${meta.company} | Ar7al`);
  let description = $derived(meta.seoDescription ?? meta.description);
  let webpageId = $derived(`${url}#webpage`);
  let breadcrumbId = $derived(`${url}#breadcrumb`);
  let roleId = $derived(`${url}#role`);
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
        worksFor: {
          "@type": "OrganizationRole",
          "@id": roleId,
          roleName: meta.title,
          description,
          startDate: normalizeIsoDate(meta.startDate),
          ...(meta.endDate ? { endDate: normalizeIsoDate(meta.endDate) } : {}),
          worksFor: {
            "@type": "Organization",
            name: meta.company,
            ...(meta.companyWebsite || meta.companyUrl
              ? { url: meta.companyWebsite ?? meta.companyUrl }
              : {}),
            address: meta.location,
          },
        },
      }),
      websiteNode(),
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
          "@id": roleId,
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
      breadcrumbNode(breadcrumbId, [
        { name: "Career", item: `${SITE_ORIGIN}/career` },
        { name: `${meta.title} at ${meta.company}`, item: url },
      ]),
    ],
  })}</script>`}
</svelte:head>

<div class="min-h-screen w-full bg-page px-4 pb-phi-lg">
  <div class="m-auto w-full max-w-3xl">
    <BackLink href="/career" label="Career" />

    <main class="mt-phi-md space-y-phi-xl md:mt-phi-lg">
      <header class="space-y-phi-sm">
        <div class="flex items-center gap-4">
          <div style:view-transition-name="career-{props.data.slug}-logo">
            <CompanyLogo company={meta.company} logo={meta.logo} mono={meta.logoMono} size="lg" />
          </div>
          <div class="min-w-0">
            <h1
              class="w-fit font-display text-3xl font-bold leading-tight tracking-tight text-ink md:text-4xl"
            >
              <span class="block" style:view-transition-name="career-{props.data.slug}">
                {meta.company}
              </span>
              <span
                class="mt-1 block font-mono text-base font-normal tracking-normal text-ink-soft"
                style:view-transition-name="career-{props.data.slug}-role"
              >
                {meta.title}
              </span>
            </h1>
          </div>
        </div>
        <p class="text-sm text-ink-mute">
          {formatDateRange(meta.startDate, meta.endDate)} · {calculateDuration(
            meta.startDate,
            meta.endDate,
          )} · {meta.type} · {meta.location} · {meta.locationType}
        </p>
        <div class="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 pt-phi-xs">
          <TechList tech={meta.technologies} />
          {#if meta.companyWebsite || meta.companyUrl}
            <div class="flex items-center gap-5">
              {#if meta.companyWebsite}
                <ActionLink href={meta.companyWebsite}>Website</ActionLink>
              {/if}
              {#if meta.companyUrl}
                <ActionLink href={meta.companyUrl}>LinkedIn</ActionLink>
              {/if}
            </div>
          {/if}
        </div>
      </header>

      {#if meta.intro}
        <p class="text-lg leading-8 text-ink">{meta.intro}</p>
      {/if}

      {#if meta.work?.length}
        <section class="space-y-phi-md">
          <h2 class="font-display text-2xl font-semibold tracking-tight text-ink md:text-3xl">
            What I worked on
          </h2>
          <NumberedList items={meta.work} />
        </section>
      {/if}

      <article class="prose empty:hidden">
        <props.data.content />
      </article>

      {#if meta.takeaway}
        <section class="space-y-phi-md">
          <h2 class="font-display text-2xl font-semibold tracking-tight text-ink md:text-3xl">
            What I took away
          </h2>
          <p class="max-w-2xl leading-8 text-ink-soft">{meta.takeaway}</p>
        </section>
      {/if}
    </main>

    <footer class="mt-phi-xl space-y-phi-lg border-t border-line pt-phi-lg">
      <PrevNext
        label="More roles"
        previous={props.data.previous && {
          href: `/career/${props.data.previous.slug}`,
          title: props.data.previous.company,
        }}
        next={props.data.next && {
          href: `/career/${props.data.next.slug}`,
          title: props.data.next.company,
        }}
      />
      <SignOff message="Want to know more about this role?" />
    </footer>
  </div>
</div>
