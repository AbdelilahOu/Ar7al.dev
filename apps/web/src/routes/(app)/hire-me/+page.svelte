<script lang="ts">
  import ContactLinks from "$lib/components/ContactLinks.svelte";
  import {
    breadcrumbNode,
    OG_IMAGE_HEIGHT,
    OG_IMAGE_TYPE,
    OG_IMAGE_WIDTH,
    PERSON_ID,
    personNode,
    SITE_EMAIL,
    SITE_NAME,
    SITE_ORIGIN,
    SITE_TWITTER,
    WEBSITE_ID,
    websiteNode,
  } from "$lib/site";

  const title = "Hire Abdelilah Ouaadouch | Senior Go Backend Engineer";
  const description =
    "Hire Abdelilah Ouaadouch for senior Go & TypeScript backend roles, contracts, freelance projects, or technical advisory. Remote or Morocco.";
  const url = `${SITE_ORIGIN}/hire-me`;
  const image = `${SITE_ORIGIN}/hire-me/social.png`;
  const imageAlt = "Hire Abdelilah Ouaadouch — Senior Go and TypeScript Backend Engineer";
  const webpageId = `${url}#webpage`;
  const breadcrumbId = `${url}#breadcrumb`;

  const roles = [
    { id: "full-time", label: "Full-time role" },
    { id: "contract", label: "Contract" },
    { id: "freelance", label: "Freelance project" },
    { id: "advisory", label: "Advisory" },
    { id: "other", label: "Other" },
  ] as const;

  type RoleId = (typeof roles)[number]["id"];

  let role: RoleId = $state("full-time");
  let name = $state("");
  let email = $state("");
  let company = $state("");
  let message = $state("");
  let website = $state("");

  let status: "idle" | "submitting" | "sent" | "error" = $state("idle");
  let errorMessage = $state("");

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    if (status === "submitting") return;

    status = "submitting";
    errorMessage = "";

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          role,
          name: name.trim(),
          email: email.trim(),
          company: company.trim() || undefined,
          message: message.trim(),
          website,
        }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(
          data?.error ||
            `Could not send your message right now. Please try again or email ${SITE_EMAIL}.`,
        );
      }

      status = "sent";
      name = "";
      email = "";
      company = "";
      message = "";
      website = "";
    } catch (err) {
      status = "error";
      errorMessage =
        err instanceof Error
          ? err.message
          : `Something went wrong sending your message. Please email ${SITE_EMAIL} directly.`;
    }
  }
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
        "@type": "ContactPage",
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
      breadcrumbNode(breadcrumbId, [{ name: "Hire me", item: url }]),
    ],
  })}</script>`}
</svelte:head>

<header class="space-y-4">
  <h1 class="font-display text-5xl italic text-ink md:text-6xl">
    Hire me
    <span class="mt-1 block font-mono text-xl not-italic normal-case text-ink-soft md:text-2xl">
      Let's work together
    </span>
  </h1>
  <p class="flex items-center gap-2.5 text-sm text-ink-soft md:text-base">
    <span class="relative flex size-2 shrink-0" aria-hidden="true">
      <span
        class="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75 motion-reduce:animate-none"
      ></span>
      <span class="relative inline-flex size-2 rounded-full bg-accent"></span>
    </span>
    Open to new opportunities · Morocco or remote
  </p>
  <p class="max-w-xl text-base text-ink-soft">
    Pick what you're reaching out about and leave a message. It goes straight to my inbox at
    <a
      href="mailto:me@ar7al.dev"
      class="text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-ink-mute"
    >
      me@ar7al.dev</a
    >.
  </p>
</header>

<section class="max-w-xl">
  {#if status === "sent"}
    <div class="space-y-4 rounded-md border border-line bg-card p-6">
      <p class="font-display text-3xl italic text-ink">Message sent</p>
      <p class="text-sm leading-6 text-ink-soft">
        Thanks for reaching out. I've received your message and will reply to your email soon.
      </p>
      <button
        type="button"
        onclick={() => (status = "idle")}
        class="inline-flex items-center rounded border border-line bg-page px-3.5 py-2 text-xs text-ink transition-colors hover:border-ink-mute"
      >
        Send another message
      </button>
    </div>
  {:else}
    <form class="space-y-6" onsubmit={handleSubmit}>
      <fieldset class="space-y-2.5">
        <legend class="text-xs uppercase tracking-widest text-ink-mute">What's this about?</legend>
        <div class="flex flex-wrap gap-2">
          {#each roles as item}
            <label
              class="cursor-pointer rounded border px-3 py-1.5 text-xs transition-colors {role ===
              item.id
                ? 'border-ink bg-raised text-ink'
                : 'border-line bg-card text-ink-soft hover:border-ink-mute hover:text-ink'}"
            >
              <input type="radio" name="role" value={item.id} bind:group={role} class="sr-only" />
              {item.label}
            </label>
          {/each}
        </div>
      </fieldset>

      <div class="grid gap-4 sm:grid-cols-2">
        <div class="space-y-1.5">
          <label for="contact-name" class="block text-xs uppercase tracking-widest text-ink-mute">
            Name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            maxlength="100"
            autocomplete="name"
            bind:value={name}
            placeholder="Your name"
            class="w-full rounded-md border border-line bg-card px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-mute focus:border-ink focus:outline-none"
          />
        </div>

        <div class="space-y-1.5">
          <label for="contact-email" class="block text-xs uppercase tracking-widest text-ink-mute">
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            required
            maxlength="200"
            autocomplete="email"
            bind:value={email}
            placeholder="you@company.com"
            class="w-full rounded-md border border-line bg-card px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-mute focus:border-ink focus:outline-none"
          />
        </div>
      </div>

      <div class="space-y-1.5">
        <label for="contact-company" class="block text-xs uppercase tracking-widest text-ink-mute">
          Company <span class="normal-case tracking-normal text-ink-mute/70">(optional)</span>
        </label>
        <input
          id="contact-company"
          type="text"
          maxlength="120"
          autocomplete="organization"
          bind:value={company}
          placeholder="Where you work"
          class="w-full rounded-md border border-line bg-card px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-mute focus:border-ink focus:outline-none"
        />
      </div>

      <div class="space-y-1.5">
        <label for="contact-message" class="block text-xs uppercase tracking-widest text-ink-mute">
          Message
        </label>
        <textarea
          id="contact-message"
          rows="5"
          required
          minlength="10"
          maxlength="4000"
          bind:value={message}
          placeholder="Tell me about the role, team, or project..."
          class="w-full resize-y rounded-md border border-line bg-card px-3.5 py-2.5 text-sm leading-6 text-ink placeholder:text-ink-mute focus:border-ink focus:outline-none"
        ></textarea>
      </div>

      <!-- Honeypot field for spam bots -->
      <div class="sr-only" aria-hidden="true">
        <label for="contact-website">Website</label>
        <input
          id="contact-website"
          type="text"
          tabindex="-1"
          autocomplete="off"
          bind:value={website}
        />
      </div>

      {#if status === "error" && errorMessage}
        <p
          role="alert"
          class="rounded-md border border-line bg-card px-3.5 py-2.5 text-xs text-ink"
        >
          {errorMessage}
        </p>
      {/if}

      <div class="flex items-center gap-4">
        <button
          type="submit"
          disabled={status === "submitting"}
          class="inline-flex cursor-pointer items-center rounded-md border border-ink bg-ink px-4 py-2.5 text-xs font-medium text-page transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {status === "submitting" ? "Sending..." : "Send message"}
        </button>
        <span class="text-xs text-ink-mute">Replies go directly to your email.</span>
      </div>
    </form>
  {/if}
</section>

<section class="space-y-4 border-t border-line pt-10">
  <h2 class="font-display text-3xl italic text-ink md:text-4xl">Elsewhere</h2>
  <ContactLinks />
</section>
