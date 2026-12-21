import { browser } from "$app/environment";

export type ThemeOverride = "light" | "dark" | null;

function readOverride(): ThemeOverride {
  if (!browser) return null;
  const value = document.documentElement.dataset.theme;
  return value === "light" || value === "dark" ? value : null;
}

let override = $state<ThemeOverride>(readOverride());

export const themeState = {
  get override(): ThemeOverride {
    return override;
  },
  set(next: ThemeOverride) {
    override = next;
  },
};
