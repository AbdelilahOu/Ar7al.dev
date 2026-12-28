<script lang="ts">
  import { colors, display } from "./og";
  import OgFrame from "./OgFrame.svelte";

  const stack = ["Go", "TypeScript", "PostgreSQL", "Docker", "Next.js", "Tauri"];
</script>

<OgFrame label="Portfolio" path="ar7al.dev" showName={false}>
  <div style="display: flex; {display} font-size: 74px; line-height: 1.05; color: {colors.ink};">
    Abdelilah Ouaadouch
  </div>
  <div style="display: flex; margin-top: 22px; font-size: 32px; color: {colors.inkSoft};">
    Senior Backend Engineer
  </div>
  <div style="display: flex; margin-top: 14px; font-size: 22px; color: {colors.inkMute};">
    Backend systems, end to end · currently at DEV-UP
  </div>
  <div style="display: flex; margin-top: 40px; font-size: 19px; color: {colors.inkSoft};">
    {stack.join(" · ")}
  </div>
</OgFrame>
