import type { AccentColor, FontSize, RadiusAxis, ThemeMode } from "@/shared/types/ui.types";

export interface AppearanceState {
  theme: ThemeMode;
  accent: AccentColor;
  radius: RadiusAxis;
  font: FontSize;
}

/** Valores de "Restablecer". Deben coincidir con los iniciales de ui.store */
export const DEFAULT_APPEARANCE: AppearanceState = {
  theme: "light",
  accent: "blue",
  radius: "rounded",
  font: "normal",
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

export const RADIUS_OPTIONS: AppearanceOption<RadiusAxis>[] = [
  { value: "rounded", label: "Redondo", description: "Esquinas redondeadas" },
  { value: "semi-rounded", label: "Semi-redondeado", description: "Bordes moderados" },
  { value: "square", label: "Sin bordes", description: "Esquinas rectas" },
];

export const FONT_OPTIONS: AppearanceOption<FontSize>[] = [
  { value: "small", label: "Pequeña", description: "14 px" },
  { value: "normal", label: "Mediana", description: "16 px" },
  { value: "large", label: "Grande", description: "18 px" },
];

/** Solo para la muestra "Aa" (los tamaños reales los define tokens.css) */
export const FONT_PREVIEW_PX: Record<FontSize, number> = { small: 14, normal: 16, large: 18 };
