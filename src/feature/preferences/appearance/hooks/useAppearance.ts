import { useCallback } from "react";

import { useUiStore } from "@/shared/store/ui.store";

import { DEFAULT_APPEARANCE, type AppearanceState } from "../config/appearance.config";

/**
 * Lectura y escritura de la apariencia. Escribe con setState (no depende del nombre de tus acciones):
 * ui.store persiste en localStorage y ThemeProvider aplica los data-* al <html> al instante.
 */
export function useAppearance() {
  const theme = useUiStore((s) => s.theme);
  const accent = useUiStore((s) => s.accent);
  const radius = useUiStore((s) => s.radius);
  const font = useUiStore((s) => s.font);

  const setAppearance = useCallback((patch: Partial<AppearanceState>) => useUiStore.setState(patch), []);
  const reset = useCallback(() => useUiStore.setState(DEFAULT_APPEARANCE), []);

  const isDefault =
    theme === DEFAULT_APPEARANCE.theme &&
    accent === DEFAULT_APPEARANCE.accent &&
    radius === DEFAULT_APPEARANCE.radius &&
    font === DEFAULT_APPEARANCE.font;

  return { theme, accent, radius, font, setAppearance, reset, isDefault };
}
