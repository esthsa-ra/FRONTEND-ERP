//src/shared/types/ui.types.ts
//funcion ui.types: Define tipos y estructuras de datos para la configuración de la interfaz de usuario en la aplicación.

/* =========================================================
   1) FUENTE ÚNICA DE VERDAD (runtime)
   Los arrays viven aquí y se exportan tal cual.
   El tipo se deriva de ellos → imposible que se desincronicen.
   La UI puede iterarlos: THEME_MODES.map(...) 
   ========================================================= */

export const THEME_MODES   = ["light", "dark"]                        as const;
export const ACCENT_COLORS = ["blue", "red", "green"]                 as const;
export const FONT_SIZES    = ["small", "normal", "large"]             as const;
export const RADIUS_AXES   = ["rounded", "semi-rounded", "square"]    as const;
export const BORDER_AXES   = ["none", "subtle", "strong"]             as const;

/* =========================================================
   2) TIPOS DERIVADOS (single source)
   Nunca escribas "blue" | "red" | "green" a mano otra vez.
   ========================================================= */

export type ThemeMode   = (typeof THEME_MODES)[number];
export type AccentColor = (typeof ACCENT_COLORS)[number];
export type FontSize    = (typeof FONT_SIZES)[number];
export type RadiusAxis  = (typeof RADIUS_AXES)[number];
export type BorderAxis  = (typeof BORDER_AXES)[number];

// Alias para compatibilidad con módulos secundarios
export type FontScale   = FontSize;
export type RadiusStyle = RadiusAxis;

/* =========================================================
   3) TIPO DE VALORES: solo los 5 ejes
   Lo consumen:
     • applyToDOM()           → escribe data-* en <html>
     • buildAntTheme()        → colorPrimary, borderRadius, etc.
     • partialize()           → qué persiste en localStorage
     • componentes de preview → muestran "current config"
   ========================================================= */

export interface UIPreferences {
  theme:    ThemeMode;
  accent:   AccentColor;
  fontSize: FontSize;
  radius:   RadiusAxis;
  border:   BorderAxis;
}

/* =========================================================
   4) DEFAULTS como const (referenciados por el store)
   Un solo lugar para cambiar el arranque de la app.
   ========================================================= */

export const UI_PREFERENCES_DEFAULTS: UIPreferences = {
  theme:    "light",
  accent:   "blue",
  fontSize: "normal",
  radius:   "rounded",
  border:   "subtle",
} as const;

/* =========================================================
   5) ESTADO COMPLETO DEL STORE
   Extiende UIPreferences (para que applyToDOM(get()) tipa)
   + agrega sidebar, transitorios y acciones.
   ========================================================= */

export interface UIState extends UIPreferences {
  /* --- Sidebar (persiste, no va al DOM) --- */
  sidebarCollapsed: boolean;

  /* --- Transitorios (no persisten, no van al DOM) --- */
  globalLoading: boolean;
  toggleOrigin: { x: number; y: number };

  /* --- Setters de preferencias --- */
  setTheme:    (theme: ThemeMode)    => void;
  setAccent:   (accent: AccentColor) => void;
  setFontSize: (size: FontSize)      => void;
  setRadius:   (radius: RadiusAxis)  => void;
  setBorder:   (border: BorderAxis)  => void;

  /* --- Acciones derivadas --- */
  toggleTheme:      () => void;
  resetPreferences: () => void;

  /* --- Sidebar --- */
  toggleSidebar:       () => void;
  setSidebarCollapsed: (value: boolean) => void;

  /* --- Transitorios --- */
  setGlobalLoading: (value: boolean) => void;
  setToggleOrigin:  (x: number, y: number) => void;
}

// ── Confirm modal config types ─────────────────────────────────────────────

export type IconType = "poweroff" | "rotateccw" | "trash2";

export interface ConfirmConfig {
  title: string;
  description: string;
  confirmText: string;
  danger: boolean;
  iconType: IconType;
  blockDelete?: boolean;
}
