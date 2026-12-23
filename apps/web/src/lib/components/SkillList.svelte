<script lang="ts">
  import { isMonoIcon, skillIcon } from "$lib/data/skills";

  interface Props {
    skills: string[];
    label?: string;
  }

  let { skills, label }: Props = $props();
</script>

<div class={label ? "grid gap-y-3 sm:grid-cols-[8rem_1fr] sm:gap-x-6" : ""}>
  {#if label}
    <p class="pt-0.5 text-xs uppercase tracking-widest text-ink-mute">{label}</p>
  {/if}
  <ul class="flex flex-wrap gap-2">
    {#each skills as skill}
      {@const icon = skillIcon(skill)}
      <li
        class="inline-flex items-center gap-2 rounded-xs border border-line bg-card px-2.5 py-1 text-xs text-ink"
      >
        {#if icon}
          <img
            src={icon}
            alt=""
            width="14"
            height="14"
            loading="lazy"
            decoding="async"
            class="size-3.5 shrink-0 object-contain {isMonoIcon(skill) ? 'light:invert' : ''}"
          />
        {:else}
          <span
            class="flex size-3.5 shrink-0 items-center justify-center rounded-xs border border-line text-[9px] text-ink-mute"
          >
            {skill.charAt(0)}
          </span>
        {/if}
        <span>{skill}</span>
      </li>
    {/each}
  </ul>
</div>
