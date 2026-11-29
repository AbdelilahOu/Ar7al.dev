import { mkdir, readdir, readFile } from "node:fs/promises";
import { basename, join } from "node:path";

import sharp from "sharp";

const web = join(import.meta.dir, "../..");
const careerDir = join(web, "src/content/career");
const outDir = join(web, "src/lib/assets/og/logos");

function frontmatter(markdown: string, key: string): string | undefined {
  const match = markdown.match(new RegExp(`^${key}:\\s*(.+)$`, "m"));
  return match?.[1].trim().replace(/^["']|["']$/g, "");
}

await mkdir(outDir, { recursive: true });

for (const file of await readdir(careerDir)) {
  if (!file.endsWith(".md")) continue;
  const markdown = await readFile(join(careerDir, file), "utf8");
  const logo = frontmatter(markdown, "logo");
  if (!logo) continue;

  const mono = frontmatter(markdown, "logoMono") === "true";
  const source = join(web, "static", logo);
  const target = join(outDir, basename(logo));

  let image = sharp(source).ensureAlpha().grayscale();
  if (mono) image = image.negate({ alpha: false });
  await image.png({ palette: true, effort: 10 }).toFile(target);

  console.log(`Wrote ${target}${mono ? " (inverted)" : ""}`);
}
