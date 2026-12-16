<script lang="ts">
  import HoverArrow from "$lib/components/HoverArrow.svelte";

  const links = [
    {
      id: "email",
      label: "Email",
      value: "abdelilah4dev@gmail.com",
      href: "mailto:abdelilah4dev@gmail.com",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      value: "Abdelilah Ouaadouch",
      href: "https://www.linkedin.com/in/ar7al/",
    },
    {
      id: "github",
      label: "GitHub",
      value: "@AbdelilahOu",
      href: "https://github.com/AbdelilahOu",
    },
    {
      id: "x",
      label: "X / Twitter",
      value: "@Abdelilah4dev",
      href: "https://x.com/Abdelilah4dev",
    },
  ] as const;
</script>

<ul class="group/list space-y-3">
  {#each links as link}
    <li>
      <a
        href={link.href}
        title="{link.label}: {link.value}"
        aria-label="{link.label}: {link.value}"
        target={link.href.startsWith("mailto:") ? undefined : "_blank"}
        rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
        class="group flex items-center gap-3 transition-opacity duration-300 group-hover/list:opacity-40 hover:opacity-100"
      >
        <span
          class="flex size-5 shrink-0 items-center justify-center text-ink-mute transition-colors group-hover:text-ink"
          aria-hidden="true"
        >
          {#if link.id === "email"}
            <svg
              viewBox="0 0 24 24"
              class="size-4"
              fill="none"
              stroke="currentColor"
              stroke-width="1.75"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
          {:else if link.id === "linkedin"}
            <svg viewBox="0 0 24 24" class="size-4" fill="currentColor">
              <path
                d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
              />
            </svg>
          {:else if link.id === "github"}
            <svg viewBox="0 0 24 24" class="size-4" fill="currentColor">
              <path
                d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
              />
            </svg>
          {:else if link.id === "x"}
            <svg viewBox="0 0 24 24" class="size-3.5" fill="currentColor">
              <path
                d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
              />
            </svg>
          {/if}
        </span>
        <span
          class="flex min-w-0 items-center gap-2 text-sm text-ink-soft transition-colors group-hover:text-ink"
        >
          <span class="truncate">{link.value}</span>
          <HoverArrow />
        </span>
      </a>
    </li>
  {/each}
</ul>
