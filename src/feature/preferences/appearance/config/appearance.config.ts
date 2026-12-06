import type { AccentColor, BorderAxis, FontSize, RadiusAxis, ThemeMode } from "@/shared/types/ui.types";

export interface AppearanceState {
  theme: ThemeMode;
  accent: AccentColor;
  radius: RadiusAxis;
  font: FontSize;
  border: BorderAxis;
}

/** Valores de "Restablecer". Deben coincidir con los iniciales de ui.store */
export const DEFAULT_APPEARANCE: AppearanceState = {
  theme: "light",
  accent: "blue",
  radius: "rounded",
  font: "normal",
  border: "subtle",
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
  { value: "blue", label: "Azul + Cyan" },
  { value: "green", label: "Verde + Verde claro" },
  { value: "red", label: "Rosa + Naranja" },
];

/** Muestras de los colores principal y complementario de cada acento. */
export const ACCENT_PREVIEW_COLORS: Record<AccentColor, string> = {
  blue: "var(--palette-blue-500)",
  green: "var(--palette-green-500)",
  red: "var(--palette-red-500)",
};

export const ACCENT_PREVIEW_SECONDARY_COLORS: Record<AccentColor, string> = {
  blue: "var(--palette-cyan-500)",
  green: "var(--palette-teal-500)",
  red: "var(--palette-orange-500)",
};

export const RADIUS_PREVIEW_PX: Record<RadiusAxis, number> = {
  rounded: 12,
  "semi-rounded": 6,
  square: 0,
};

export const RADIUS_OPTIONS: AppearanceOption<RadiusAxis>[] = [
  { value: "rounded", label: "Redondo", description: "Esquinas redondeadas" },
  { value: "semi-rounded", label: "Semi-redondeado", description: "Bordes moderados" },
  { value: "square", label: "Sin bordes", description: "Esquinas rectas" },
];

export const BORDER_OPTIONS: AppearanceOption<BorderAxis>[] = [
  { value: "none", label: "Sin bordes" },
  { value: "subtle", label: "Suave" },
  { value: "strong", label: "Marcado" },
];

export const FONT_OPTIONS: AppearanceOption<FontSize>[] = [
  { value: "small", label: "Pequeña", description: "14 px" },
  { value: "normal", label: "Mediana", description: "16 px" },
  { value: "large", label: "Grande", description: "18 px" },
];

/** Solo para la muestra "Aa" (los tamaños reales los define tokens.css) */
export const FONT_PREVIEW_PX: Record<FontSize, number> = { small: 14, normal: 16, large: 18 };
