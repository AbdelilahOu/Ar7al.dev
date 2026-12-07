<script lang="ts">
  import HoverArrow from "$lib/components/HoverArrow.svelte";

  export interface RelatedItem {
    href: string;
    title: string;
    description: string;
    kind: "Article" | "Project";
  }

  interface Props {
    heading?: string;
    items: RelatedItem[];
  }

  let { heading = "Related", items }: Props = $props();
</script>

{#if items.length > 0}
  <section class="space-y-6" aria-label={heading}>
    <h2 class="font-display text-3xl italic text-ink md:text-4xl">{heading}</h2>
    <ul class="group/list space-y-6">
      {#each items as item}
        <li>
          <a
            href={item.href}
            class="group block transition-opacity duration-300 group-hover/list:opacity-40 hover:opacity-100"
          >
            <div class="flex items-center gap-3">
              <span class="text-xs uppercase tracking-widest text-ink-mute">{item.kind}</span>
            </div>
            <div class="mt-1 flex items-center gap-3">
              <h3 class="text-lg leading-snug text-ink sm:text-xl">{item.title}</h3>
              <HoverArrow />
            </div>
            <p class="mt-2 max-w-xl text-sm leading-6 text-ink-soft">{item.description}</p>
          </a>
        </li>
      {/each}
    </ul>
  </section>
{/if}
