import { useUIStore } from "@/shared/store/ui.store";

import type { AppearanceState } from "../config/appearance.config";

export function useAppearance() {
  const theme = useUIStore((state) => state.theme);
  const accent = useUIStore((state) => state.accent);
  const radius = useUIStore((state) => state.radius);
  const fontSize = useUIStore((state) => state.fontSize);
  const border = useUIStore((state) => state.border);
  const setTheme = useUIStore((state) => state.setTheme);
  const setAccent = useUIStore((state) => state.setAccent);
  const setRadius = useUIStore((state) => state.setRadius);
  const setFontSize = useUIStore((state) => state.setFontSize);
  const setBorder = useUIStore((state) => state.setBorder);
  const resetPreferences = useUIStore((state) => state.resetPreferences);

  const setAppearance = (patch: Partial<AppearanceState>) => {
    if (patch.theme !== undefined) setTheme(patch.theme);
    if (patch.accent !== undefined) setAccent(patch.accent);
    if (patch.radius !== undefined) setRadius(patch.radius);
    if (patch.font !== undefined) setFontSize(patch.font);
    if (patch.border !== undefined) setBorder(patch.border);
  };

  const isDefault =
    theme === "light" &&
    accent === "blue" &&
    radius === "rounded" &&
    fontSize === "normal" &&
    border === "subtle";

  return {
    theme,
    accent,
    radius,
    font: fontSize,
    border,
    setAppearance,
    reset: resetPreferences,
    isDefault,
  };
}
