import { read } from "$app/server";
import serif from "$lib/assets/fonts/InstrumentSerif-Italic.woff";
import mono from "$lib/assets/fonts/JetBrainsMono-Regular.ttf";
import { CustomFont, resolveFonts } from "@ethercorps/sveltekit-og/fonts";

export function ogFonts() {
  return resolveFonts([
    new CustomFont("JetBrainsMono", () => read(mono).arrayBuffer(), { weight: 400 }),
    new CustomFont("InstrumentSerif", () => read(serif).arrayBuffer(), {
      weight: 400,
      style: "italic",
    }),
  ]);
}
