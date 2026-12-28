<script lang="ts">
  import { colors, display, titleSize, truncate } from "./og";
  import OgFrame from "./OgFrame.svelte";

  interface Props {
    title: string;
    description: string;
    tech: string[];
    github: string;
    createdAt: string;
  }

  let { title, description, tech, github, createdAt }: Props = $props();

  let date = $derived(
    new Date(createdAt).toLocaleDateString("en-US", { month: "long", year: "numeric" }),
  );
  let meta = $derived(github ? `${date} · ${github.replace("https://", "")}` : date);
</script>

<OgFrame label="Project" path="ar7al.dev/projects">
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
    {truncate(description, 150)}
  </div>
  <div style="display: flex; margin-top: 22px; font-size: 19px; color: {colors.inkSoft};">
    {truncate(tech.slice(0, 5).join(" · "), 60)}
  </div>
  <div style="display: flex; margin-top: 10px; font-size: 19px; color: {colors.inkMute};">
    {meta}
  </div>
</OgFrame>
