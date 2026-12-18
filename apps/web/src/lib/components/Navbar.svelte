<script lang="ts">
  import { page } from "$app/state";
  import ThemeToggle from "$lib/components/ThemeToggle.svelte";

  const links = [
    { href: "/", label: "Home" },
    { href: "/projects", label: "Projects" },
    { href: "/career", label: "Career" },
    { href: "/blog", label: "Blog" },
  ];
</script>

<nav
  class="nav-dither flex items-center sticky top-0 z-50 gap-4 sm:gap-6 -mx-4 px-4 py-6 text-sm md:text-base"
>
  {#each links as link}
    <a
      href={link.href}
      class="transition-colors {page.url.pathname === link.href
        ? 'text-ink border-ink'
        : 'text-ink-soft hover:text-ink'}"
    >
      {link.label}
    </a>
  {/each}
  <a
    href="/hire-me"
    class="group relative inline-block -rotate-2 whitespace-nowrap transition-[color,transform] duration-200 hover:rotate-0 {page
      .url.pathname === '/hire-me'
      ? 'text-ink'
      : 'text-ink-soft hover:text-ink'}"
  >
    Hire me
    <svg
      viewBox="0 0 68 8"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="none"
      class="pointer-events-none absolute -bottom-1.5 left-0 h-2 w-full text-accent transition-transform duration-200 group-hover:scale-x-105"
    >
      <path
        d="M2 5.5 Q6 1.5 10 5.5 T18 5.5 T26 5.5 T34 5.5 T42 5.5 T50 5.5 T58 5.5 T66 5.5"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  </a>
  <ThemeToggle />
</nav>
