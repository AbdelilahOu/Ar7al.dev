<script lang="ts">
  import HoverArrow from "$lib/components/HoverArrow.svelte";

  export interface RelatedItem {
    href: string;
    title: string;
    description: string;
    kind: "Article" | "Project";
    date?: string;
  }

  interface Props {
    heading?: string;
    items: RelatedItem[];
  }

  let { heading = "Related", items }: Props = $props();

  function shortDate(value?: string): string | null {
    if (!value) return null;
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) return null;
    return parsed.toLocaleDateString("en-US", { month: "short", year: "numeric" });
  }
</script>

{#if items.length > 0}
  <section class="space-y-phi-md" aria-label={heading}>
    <h2 class="font-display text-2xl font-semibold tracking-tight text-ink md:text-3xl">
      {heading}
    </h2>
    <ul class="group/list space-y-phi-sm">
      {#each items as item}
        {@const formattedDate = shortDate(item.date)}
        <li>
          <a
            href={item.href}
            title="{item.title} — {item.description}"
            class="group flex items-baseline gap-3 transition-opacity duration-300 group-hover/list:opacity-40 hover:opacity-100"
          >
            <span class="flex shrink-0 items-center gap-1.5 text-sm text-ink sm:text-[15px]">
              <span>{item.title}</span>
              <HoverArrow />
            </span>
            <span class="min-w-0 flex-1 truncate text-xs text-ink-soft sm:text-sm">
              {item.description}
            </span>
            {#if formattedDate}
              <span
                class="hidden shrink-0 text-xs whitespace-nowrap text-ink-mute tabular-nums sm:inline"
              >
                {formattedDate}
              </span>
            {/if}
          </a>
        </li>
      {/each}
    </ul>
  </section>
{/if}
