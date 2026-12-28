<script lang="ts">
  import { colors, display, truncate } from "./og";
  import OgFrame from "./OgFrame.svelte";

  interface Props {
    projects: { title: string; tech: string[] }[];
  }

  let { projects }: Props = $props();
</script>

<OgFrame label="Projects" path="ar7al.dev/projects">
  <div style="display: flex; {display} font-size: 64px; line-height: 1.05; color: {colors.ink};">
    Software I've built
  </div>
  <div style="display: flex; margin-top: 12px; font-size: 22px; color: {colors.inkSoft};">
    Cross-platform apps, web platforms, and developer tools
  </div>

  <div style="display: flex; flex-direction: column; margin-top: 30px;">
    {#each projects as project, i}
      <div
        style="display: flex; justify-content: space-between; align-items: baseline; gap: 24px; padding: 12px 0; border-top: 1px solid {i
          ? colors.line
          : 'transparent'};"
      >
        <span style="display: flex; font-size: 26px; color: {colors.ink};">{project.title}</span>
        <span style="display: flex; font-size: 18px; color: {colors.inkMute};">
          {truncate(project.tech.slice(0, 3).join(" · "), 38)}
        </span>
      </div>
    {/each}
  </div>
</OgFrame>
