import { useCallback } from "react";

import { useUIStore } from "@/shared/store/ui.store";
import type { UIState } from "@/shared/types/ui.types";

import type { AppearanceState } from "../config/appearance.config";

/**
 * Lectura y escritura de la apariencia. Escribe con setState (no depende del nombre de tus acciones):
 * ui.store persiste en localStorage y ThemeProvider aplica los data-* al <html> al instante.
 */
export function useAppearance() {
  const theme = useUIStore((s: UIState) => s.theme);
  const accent = useUIStore((s: UIState) => s.accent);
  const radius = useUIStore((s: UIState) => s.radius);
  const fontSize = useUIStore((s: UIState) => s.fontSize);

  const setAppearance = useCallback((patch: Partial<AppearanceState>) => useUIStore.setState(patch as any), []);
  const reset = useCallback(() => useUIStore.getState().resetPreferences(), []);

  return { theme, accent, radius, font: fontSize, setAppearance, reset, isDefault: false };
}
