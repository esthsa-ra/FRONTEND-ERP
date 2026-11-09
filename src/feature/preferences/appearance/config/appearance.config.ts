import type { AccentColor, FontScale, RadiusStyle, ThemeMode } from "@/shared/types/ui.types";

export interface AppearanceState {
  theme: ThemeMode;
  accent: AccentColor;
  radius: RadiusStyle;
  font: FontScale;
}

/** Valores de "Restablecer". Deben coincidir con los iniciales de ui.store */
export const DEFAULT_APPEARANCE: AppearanceState = {
  theme: "light",
  accent: "blue",
  radius: "soft",
  font: "md",
};

export interface AppearanceOption<T extends string> {
  value: T;
  label: string;
  description?: string;
}

export const THEME_OPTIONS: AppearanceOption<ThemeMode>[] = [
  { value: "light", label: "Claro" },
  { value: "dark", label: "Oscuro" },
];

export const ACCENT_OPTIONS: AppearanceOption<AccentColor>[] = [
  { value: "blue", label: "Azul" },
  { value: "green", label: "Verde" },
  { value: "red", label: "Rojo" },
];

export const RADIUS_OPTIONS: AppearanceOption<RadiusStyle>[] = [
  { value: "pill", label: "Circular", description: "Casi circular" },
  { value: "soft", label: "Semi-redondeado" },
  { value: "square", label: "Sin bordes", description: "Esquinas rectas" },
];

export const FONT_OPTIONS: AppearanceOption<FontScale>[] = [
  { value: "sm", label: "Pequeña", description: "14 px" },
  { value: "md", label: "Mediana", description: "16 px" },
  { value: "lg", label: "Grande", description: "18 px" },
];

/** Solo para la muestra "Aa" (los tamaños reales los define tokens.css) */
export const FONT_PREVIEW_PX: Record<FontScale, number> = { sm: 14, md: 16, lg: 18 };
