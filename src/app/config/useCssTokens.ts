// src/shared/hooks/useCssTokens.ts
// funcion: Hook reactivo que observa cambios en los atributos de tema del DOM (data-theme, data-accent,
//          data-radius, data-font) mediante MutationObserver y extrae los valores computados reales
//          de las variables CSS y el fontSize raíz, manteniendo a CSS como única fuente de verdad
//          para sincronizar la configuración de Ant Design.

import { useMemo, useSyncExternalStore } from "react";

/** Variables de tokens.css que antd necesita conocer */
const VARS = [
  "--bg",
  "--surface",
  "--border",
  "--text",
  "--muted",
  "--accent",
  "--r-control",
  "--r-card",
] as const;

export interface CssTokens {
  values: Record<(typeof VARS)[number], string>;
  rootFontSize: number;
}

function subscribe(onChange: () => void): () => void {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme", "data-accent", "data-radius", "data-font"],
  });
  return () => observer.disconnect();
}

// Devuelve un string: useSyncExternalStore lo compara por valor y solo re-renderiza si cambia algo
function getSnapshot(): string {
  const style = getComputedStyle(document.documentElement);
  const values: Record<string, string> = {};
  for (const name of VARS) values[name] = style.getPropertyValue(name).trim();
  return JSON.stringify({ values, rootFontSize: parseFloat(style.fontSize) || 16 });
}

/** Lee los tokens YA resueltos del DOM (CSS es la única fuente de verdad) */
export function useCssTokens(): CssTokens {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot);
  return useMemo(() => JSON.parse(snapshot) as CssTokens, [snapshot]);
}

