<script lang="ts">
  import { isMonoIcon, skillIcon } from "$lib/data/skills";

  interface Props {
    tech: string[];
    size?: "sm" | "md";
    label?: string;
  }

  let { tech, size = "md", label = "Tech stack" }: Props = $props();
</script>

<ul class="flex flex-wrap items-center {size === 'sm' ? 'gap-1.5' : 'gap-2'}" aria-label={label}>
  {#each tech as name}
    {@const icon = skillIcon(name)}
    <li
      class="inline-flex items-center whitespace-nowrap rounded-xs border border-line bg-card {size ===
      'sm'
        ? 'gap-1.5 px-2 py-0.5 text-[11px] text-ink-soft'
        : 'gap-1.5 px-2.5 py-1 text-xs text-ink'}"
    >
      {#if icon}
        <img
          src={icon}
          alt=""
          width={size === "sm" ? 12 : 14}
          height={size === "sm" ? 12 : 14}
          loading="lazy"
          decoding="async"
          class="shrink-0 object-contain {size === 'sm' ? 'size-3' : 'size-3.5'} {isMonoIcon(name)
            ? 'light:invert'
            : ''}"
        />
      {/if}
      <span>{name}</span>
    </li>
  {/each}
</ul>
