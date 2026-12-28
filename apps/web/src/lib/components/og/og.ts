import background from "$lib/assets/og/dither-light.png?inline";

const assets = import.meta.glob<string>("/src/lib/assets/og/logos/*", {
  query: "?inline",
  import: "default",
  eager: true,
});

export const asset = (path?: string) => (path ? assets[`/src/lib/assets/og${path}`] : undefined);

export const ditherBackground = background;

export const colors = {
  page: "#faf9f6",
  card: "#f3f2ee",
  line: "#dcd9d1",
  ink: "#1c1b19",
  inkSoft: "#55524c",
  inkMute: "#67645d",
};

export const display = "font-family: SpaceGrotesk; font-weight: 700; letter-spacing: -0.03em;";

export function truncate(text: string, max: number) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const end = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf(": "), cut.lastIndexOf("; "));
  if (end > max / 2) return text.slice(0, end) + ".";
  return text.slice(0, cut.lastIndexOf(" ")) + "...";
}

export function titleSize(title: string) {
  if (title.length > 60) return 44;
  if (title.length > 36) return 52;
  return 62;
}
