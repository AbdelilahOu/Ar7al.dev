<script lang="ts">
  import ListRow from "$lib/components/ListRow.svelte";
  import ThemedImage from "$lib/components/ThemedImage.svelte";
  import type { Post } from "$lib/types";

  interface Props {
    post: Post;
    showImage?: boolean;
    eagerImage?: boolean;
  }

  let { post, showImage = false, eagerImage = false }: Props = $props();

  let published = $derived(
    new Date(post.date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }),
  );
</script>

{#snippet cover()}
  {#if post.cover}
    <div
      class="w-full max-w-xl overflow-hidden rounded-xs border border-line"
      style:view-transition-name="post-{post.slug}-image"
    >
      <ThemedImage
        src={post.cover}
        light={post.coverLight}
        alt={post.imageAlt ?? post.title}
        sizes="(min-width: 38rem) 36rem, calc(100vw - 2rem)"
        class="h-auto w-full transition-transform duration-500 group-hover:scale-[1.015]"
        eager={eagerImage}
      />
    </div>
  {/if}
{/snippet}

<ListRow
  href="/blog/{post.slug}"
  title={post.title}
  linkTitle="{post.title} - {post.description}"
  subtitle={post.tags.join(" · ")}
  description={post.description}
  meta={published}
  transitionName="post-{post.slug}"
  media={showImage && post.cover ? cover : undefined}
/>
