<script lang="ts">
  import ExperienceRow from "$lib/components/ExperienceRow.svelte";
  import InlineLink from "$lib/components/InlineLink.svelte";
  import type { Experience } from "$lib/data/experiences";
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
    SOCIAL_URLS,
    WEBSITE_ID,
    websiteNode,
  } from "$lib/site";

  let props: { data: { experiences: Experience[] } } = $props();

  const title = "Career & Experience | Abdelilah Ouaadouch";
  const description =
    "Career history of Abdelilah Ouaadouch, a senior Go and TypeScript backend engineer building APIs, event-driven services, and mobile apps.";
  const url = `${SITE_ORIGIN}/career`;
  const image = `${SITE_ORIGIN}/career/social.png`;
  const imageAlt = "Professional career and engineering experience of Abdelilah Ouaadouch";
  const webpageId = `${url}#webpage`;
  const breadcrumbId = `${url}#breadcrumb`;

  const careerRoles = $derived(
    props.data.experiences.map((experience) => ({
      "@type": "OrganizationRole",
      "@id": `${SITE_ORIGIN}/career/${experience.slug}#role`,
      roleName: experience.title,
      description: experience.seoDescription ?? experience.description,
      startDate: normalizeIsoDate(experience.startDate),
      ...(experience.endDate ? { endDate: normalizeIsoDate(experience.endDate) } : {}),
      worksFor: {
        "@type": "Organization",
        name: experience.company,
        ...(experience.companyWebsite || experience.companyUrl
          ? { url: experience.companyWebsite ?? experience.companyUrl }
          : {}),
        address: experience.location,
      },
    })),
  );

  const experienceItems = $derived(
    props.data.experiences.map((experience, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: `${experience.title} at ${experience.company}`,
      url: `${SITE_ORIGIN}/career/${experience.slug}`,
      item: {
        "@type": "WebPage",
        "@id": `${SITE_ORIGIN}/career/${experience.slug}#webpage`,
        url: `${SITE_ORIGIN}/career/${experience.slug}`,
        name: `${experience.title} at ${experience.company}`,
        description: experience.seoDescription ?? experience.description,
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
      personNode({ worksFor: careerRoles }),
      websiteNode(),
      {
        "@type": "ItemList",
        "@id": `${url}#experience-list`,
        itemListElement: experienceItems,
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
          "@id": `${url}#experience-list`,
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
      breadcrumbNode(breadcrumbId, [{ name: "Career", item: url }]),
    ],
  })}</script>`}
</svelte:head>

<header class="space-y-phi-sm">
  <h1 class="font-display text-4xl font-bold tracking-tight text-ink md:text-5xl">
    Career
    <span
      class="mt-1 block font-mono text-xl font-normal tracking-normal normal-case text-ink-soft md:text-2xl"
    >
      Professional Experience
    </span>
  </h1>
  <p class="text-base text-ink-soft md:text-lg">
    My journey as a backend engineer, building systems and applications across healthcare,
    education, and enterprise domains.
  </p>
</header>

<section class="space-y-phi-md">
  <h2 class="font-display text-2xl font-semibold tracking-tight text-ink md:text-3xl">
    Work Experience
  </h2>

  {#if props.data.experiences.length > 0}
    <ul class="group/list space-y-phi-lg">
      {#each props.data.experiences as experience}
        <li><ExperienceRow {experience} /></li>
      {/each}
    </ul>

    <p class="mt-phi-lg text-sm text-ink-mute">
      Want to connect? Find me on <InlineLink href={SOCIAL_URLS.linkedin}>LinkedIn</InlineLink> or check
      out my <InlineLink href={SOCIAL_URLS.github}>GitHub</InlineLink>.
    </p>
  {:else}
    <p class="text-sm text-ink-soft">No experience entries yet. Check back soon.</p>
  {/if}
</section>
