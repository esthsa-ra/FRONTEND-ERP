//src/shared/store/ui.store.ts
//funcion ui.store: Proporciona un store de Zustand para manejar el estado de la interfaz de usuario en la aplicación.

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

import {
  UI_PREFERENCES_DEFAULTS,
  type UIPreferences,
  type UIState,
} from "@/shared/types/ui.types";

/* =========================================================
   Puente Zustand → DOM
   Único lugar del sistema que escribe data-* en <html>.
   Recibe UIPreferences (5 campos), no UIState (con setters,
   loading, etc.) → TS impide aplicar al DOM campos ajenos.
   ========================================================= */
function applyToDOM(prefs: UIPreferences) {
  const root = document.documentElement;
  root.dataset.theme    = prefs.theme;
  root.dataset.accent   = prefs.accent;
  root.dataset.fontSize = prefs.fontSize;
  root.dataset.radius   = prefs.radius;
  root.dataset.border   = prefs.border;
}

/* =========================================================
   Tipo exacto de lo que se persiste.
   Si añades un eje nuevo → TS te obliga a actualizar aquí.
   ========================================================= */
type PersistedState = UIPreferences & {
  sidebarCollapsed: boolean;
};

/* =========================================================
   Store
   ========================================================= */
export const useUIStore = create<UIState>()(
  persist(
    (set, get) => ({
      /* ---------- Valores iniciales ---------- */
      ...UI_PREFERENCES_DEFAULTS,

      sidebarCollapsed: false,
      globalLoading: false,
      toggleOrigin: { x: 0, y: 0 },

      /* ---------- Setters de preferencias ---------- */
      /* Patrón: set() → estado · applyToDOM(get()) → <html> */
      setTheme: (theme) => {
        set({ theme });
        applyToDOM(get());
      },

      setAccent: (accent) => {
        set({ accent });
        applyToDOM(get());
      },

      setFontSize: (fontSize) => {
        set({ fontSize });
        applyToDOM(get());
      },

      setRadius: (radius) => {
        set({ radius });
        applyToDOM(get());
      },

      setBorder: (border) => {
        set({ border });
        applyToDOM(get());
      },

      /* ---------- Acciones derivadas ---------- */
      toggleTheme: () => {
        const theme = get().theme === "light" ? "dark" : "light";
        set({ theme });
        applyToDOM(get());
      },

      resetPreferences: () => {
        set(UI_PREFERENCES_DEFAULTS);
        applyToDOM(get());
      },

      /* ---------- Sidebar ---------- */
      toggleSidebar: () =>
        set({ sidebarCollapsed: !get().sidebarCollapsed }),

      setSidebarCollapsed: (value) =>
        set({ sidebarCollapsed: value }),

      /* ---------- Transitorios (no persisten) ---------- */
      setGlobalLoading: (value) => set({ globalLoading: value }),

      setToggleOrigin: (x, y) => set({ toggleOrigin: { x, y } }),
    }),

    {
      /* Debe coincidir con el nombre */
      name: "ui-store",

      storage: createJSONStorage(() => localStorage),

      version: 1,

      partialize: (state): PersistedState => ({
        theme:            state.theme,
        accent:           state.accent,
        fontSize:         state.fontSize,
        radius:           state.radius,
        border:           state.border,
        sidebarCollapsed: state.sidebarCollapsed,
      }),

      /* Al leer localStorage al arrancar, re-aplicar al <html>. */
      onRehydrateStorage: () => (state) => {
        if (state) applyToDOM(state);
      },
    }
  )
);