<script lang="ts">
  import { SITE_EMAIL } from "$lib/site";

  import { colors, display } from "./og";
  import OgFrame from "./OgFrame.svelte";
</script>

<OgFrame label="Hire me" path="ar7al.dev/hire-me">
  <div style="display: flex; {display} font-size: 64px; line-height: 1.05; color: {colors.ink};">
    Hire me
  </div>

  <div
    style="display: flex; margin-top: 22px; font-size: 22px; line-height: 1.5; color: {colors.inkSoft};"
  >
    Open to senior backend and full-stack roles in Morocco or remote. Send a message about a role,
    contract, or project.
  </div>

  <div
    style="display: flex; gap: 14px; margin-top: 34px; font-size: 16px; color: {colors.inkMute};"
  >
    <span style="display: flex;">Full-time</span>
    <span style="display: flex;">·</span>
    <span style="display: flex;">Contract</span>
    <span style="display: flex;">·</span>
    <span style="display: flex;">Freelance</span>
    <span style="display: flex;">·</span>
    <span style="display: flex;">{SITE_EMAIL}</span>
  </div>
</OgFrame>
