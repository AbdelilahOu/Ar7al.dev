<script lang="ts">
  import { colors, display, truncate } from "./og";
  import OgFrame from "./OgFrame.svelte";
  import OgLogo from "./OgLogo.svelte";

  interface Props {
    title: string;
    company: string;
    description: string;
    technologies: string[];
    logo?: string;
    meta: string;
  }

  let { title, company, description, technologies, logo, meta }: Props = $props();
</script>

<OgFrame label="Experience" path="ar7al.dev/career">
  <div style="display: flex; align-items: center; gap: 24px;">
    <OgLogo {company} {logo} size={72} />
    <div style="display: flex; flex-direction: column;">
      <span style="display: flex; {display} font-size: 64px; line-height: 1; color: {colors.ink};"
        >{company}</span
      >
      <span style="display: flex; margin-top: 8px; font-size: 24px; color: {colors.inkSoft};"
        >{title}</span
      >
    </div>
  </div>
  <div
    style="display: flex; margin-top: 24px; font-size: 22px; line-height: 1.5; color: {colors.inkSoft};"
  >
    {truncate(description, 140)}
  </div>
  <div style="display: flex; margin-top: 20px; font-size: 19px; color: {colors.inkSoft};">
    {truncate(technologies.slice(0, 5).join(" · "), 60)}
  </div>
  <div style="display: flex; margin-top: 10px; font-size: 18px; color: {colors.inkMute};">
    {truncate(meta, 60)}
  </div>
</OgFrame>
