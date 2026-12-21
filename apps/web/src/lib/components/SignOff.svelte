<script lang="ts">
  import InlineLink from "$lib/components/InlineLink.svelte";
  import { SOCIAL_URLS } from "$lib/site";

  interface Props {
    message: string;
  }

  let { message }: Props = $props();
</script>

<p class="text-sm text-ink-mute">
  {message} Read more <InlineLink href="/">about me</InlineLink>, explore my
  <InlineLink href="/projects">projects</InlineLink>,
  <InlineLink href="/career">career</InlineLink>, or
  <InlineLink href="/blog">blog</InlineLink>,
  <InlineLink href="/hire-me">get in touch</InlineLink>, or find me on
  <InlineLink href={SOCIAL_URLS.x}>X</InlineLink>
  and
  <InlineLink href={SOCIAL_URLS.linkedin}>LinkedIn</InlineLink>.
</p>
