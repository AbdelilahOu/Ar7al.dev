<script lang="ts">
  import HoverArrow from "$lib/components/HoverArrow.svelte";
  import type { Snippet } from "svelte";

  interface Props {
    href: string;
    title: string;
    linkTitle?: string;
    subtitle?: string;
    description?: string;
    meta?: string;
    icon?: Snippet;
    media?: Snippet;
    footer?: Snippet;
    transitionName?: string;
    iconTransitionName?: string;
    subtitleTransitionName?: string;
  }

  let {
    href,
    title,
    linkTitle,
    subtitle,
    description,
    meta,
    icon,
    media,
    footer,
    transitionName,
    iconTransitionName,
    subtitleTransitionName,
  }: Props = $props();
</script>

<a
  {href}
  title={linkTitle ?? title}
  class="group block transition-opacity duration-300 group-hover/list:opacity-40 hover:opacity-100"
>
  <div class="grid gap-y-3 sm:grid-cols-[1fr_auto] sm:gap-x-6">
    <div class="min-w-0">
      <div class="flex items-center gap-3">
        {#if icon}
          <div style:view-transition-name={iconTransitionName}>
            {@render icon()}
          </div>
        {/if}
        <h3
          class="text-xl leading-snug text-ink sm:text-2xl"
          style:view-transition-name={transitionName}
        >
          {title}
        </h3>
        <HoverArrow />
      </div>
      {#if media}
        <div class="mt-phi-sm">
          {@render media()}
        </div>
      {/if}
      {#if subtitle}
        <p
          class="mt-phi-xs text-sm text-ink-soft"
          style:view-transition-name={subtitleTransitionName}
        >
          {subtitle}
        </p>
      {/if}
      {#if meta}
        <p class="mt-1 text-xs text-ink-mute sm:hidden">{meta}</p>
      {/if}
      {#if description}
        <p class="mt-phi-xs max-w-xl text-[15px] leading-6 text-ink-soft">{description}</p>
      {/if}
      {#if footer}
        <div class="mt-phi-xs">
          {@render footer()}
        </div>
      {/if}
    </div>
    {#if meta}
      <p class="hidden pt-1.5 text-right text-sm whitespace-nowrap text-ink-mute sm:block">
        {meta}
      </p>
    {/if}
  </div>
</a>
