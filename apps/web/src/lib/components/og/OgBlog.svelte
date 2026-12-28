<script lang="ts">
  import { colors, display, titleSize, truncate } from "./og";
  import OgFrame from "./OgFrame.svelte";

  interface Props {
    title: string;
    description: string;
    date: string;
    tags: string[];
  }

  let { title, description, date, tags }: Props = $props();
</script>

<OgFrame label="Blog post" path="ar7al.dev/blog">
  <div
    style="display: flex; {display} font-size: {titleSize(
      title,
    )}px; line-height: 1.05; color: {colors.ink};"
  >
    {title}
  </div>
  <div
    style="display: flex; margin-top: 22px; font-size: 22px; line-height: 1.5; color: {colors.inkSoft};"
  >
    {truncate(description, 170)}
  </div>
  <div style="display: flex; margin-top: 22px; font-size: 19px; color: {colors.inkMute};">
    {truncate(
      [
        new Date(date).toLocaleDateString("en-US", { dateStyle: "medium" }),
        ...tags.slice(0, 3),
      ].join(" · "),
      56,
    )}
  </div>
</OgFrame>
