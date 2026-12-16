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
      class="aspect-[16/10] w-full max-w-lg overflow-hidden rounded-md border border-line"
      style:view-transition-name="post-{post.slug}-image"
    >
      <ThemedImage
        src={post.cover}
        light={post.coverLight}
        alt={post.imageAlt ?? post.title}
        sizes="(min-width: 34rem) 32rem, calc(100vw - 2rem)"
        class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.015]"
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
