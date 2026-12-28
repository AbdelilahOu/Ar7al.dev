import { read } from "$app/server";
import mono from "$lib/assets/fonts/JetBrainsMono-Regular.ttf";
import display from "$lib/assets/fonts/SpaceGrotesk-Bold.ttf";
import { CustomFont, resolveFonts } from "@ethercorps/sveltekit-og/fonts";

export function ogFonts() {
  return resolveFonts([
    new CustomFont("JetBrainsMono", () => read(mono).arrayBuffer(), { weight: 400 }),
    new CustomFont("SpaceGrotesk", () => read(display).arrayBuffer(), {
      weight: 700,
    }),
  ]);
}
