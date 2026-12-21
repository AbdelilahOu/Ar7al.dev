<script lang="ts">
  import { themeState } from "$lib/theme.svelte";
  import type { Picture } from "@sveltejs/enhanced-img";

  interface Props {
    src: Picture;
    light?: Picture | null;
    alt: string;
    class?: string;
    sizes?: string;
    eager?: boolean;
  }

  let {
    src,
    light,
    alt,
    class: className = "",
    sizes = "(min-width: 50rem) 48rem, calc(100vw - 2rem)",
    eager = false,
  }: Props = $props();

  function widthSrcset(srcset: string, width: number): string {
    const entries = srcset.split(",").map((entry) => {
      const [url, density = "1x"] = entry.trim().split(/\s+/);
      return { url, density: parseFloat(density) };
    });
    const max = Math.max(...entries.map((entry) => entry.density));
    return entries
      .map((entry) => `${entry.url} ${Math.round((width * entry.density) / max)}w`)
      .join(", ");
  }

  let active = $derived(light && themeState.override === "light" ? light : src);
  let useSystemMedia = $derived(Boolean(light) && themeState.override === null);
</script>

<picture>
  {#if useSystemMedia && light}
    {#each Object.entries(light.sources) as [format, srcset] (`light-${format}`)}
      <source
        media="(prefers-color-scheme: light)"
        srcset={widthSrcset(srcset, light.img.w)}
        {sizes}
        type="image/{format}"
      />
    {/each}
  {/if}
  {#each Object.entries(active.sources) as [format, srcset] (`active-${themeState.override ?? "auto"}-${format}`)}
    <source srcset={widthSrcset(srcset, active.img.w)} {sizes} type="image/{format}" />
  {/each}
  <img
    src={active.img.src}
    width={active.img.w}
    height={active.img.h}
    {alt}
    class={className}
    loading={eager ? "eager" : "lazy"}
    fetchpriority={eager ? "high" : undefined}
    decoding="async"
  />
</picture>
