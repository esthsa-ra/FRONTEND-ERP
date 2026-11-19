//src/app/providers/ThemeProvider.tsx
//funcion: Centraliza la configuración visual de Ant Design.
// Responsabilidades:
//  - Lee las 5 preferencias del store.
//  - Genera el ThemeConfig de Ant Design mediante buildAntTheme().
//  - Envuelve al árbol con ConfigProvider.
//
// Los atributos data-* en <html> se sincronizan desde
// applyToDOM() en ui.store.ts (no se duplican aquí).
import { useMemo, type PropsWithChildren } from "react";

import { ConfigProvider } from "antd";

import { buildAntTheme } from "@/app/config/antd-theme.config";
import { useUIStore } from "@/shared/store/ui.store";

/**
 * Centraliza la configuración visual de Ant Design.
 *
 * Responsabilidades:
 *  - Lee las 5 preferencias del store.
 *  - Genera el ThemeConfig de Ant Design mediante buildAntTheme().
 *  - Envuelve al árbol con ConfigProvider.
 *
 * Los atributos data-* en <html> se sincronizan desde
 * applyToDOM() en ui.store.ts (no se duplican aquí).
 */
export const ThemeProvider = ({ children }: PropsWithChildren) => {
  const theme = useUIStore((s) => s.theme);
  const accent = useUIStore((s) => s.accent);
  const fontSize = useUIStore((s) => s.fontSize);
  const radius = useUIStore((s) => s.radius);
  const border = useUIStore((s) => s.border);

  const antTheme = useMemo(
    () => buildAntTheme({ theme, accent, fontSize, radius, border }),
    [theme, accent, fontSize, radius, border],
  );

  return (
    <ConfigProvider theme={antTheme}>
      {children}
    </ConfigProvider>
  );
};
