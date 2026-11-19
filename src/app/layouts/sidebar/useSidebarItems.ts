//src/app/layouts/sidebar/useSidebarItems.ts
//funcion: Hook que filtra los grupos e ítems del menú lateral (sidebar) según 
// los permisos del usuario logueado. 
// Un grupo sin ítems visibles desaparece.
import { useMemo } from "react";

import { useViewer } from "@/feature/auth";

import { NAVIGATION, type NavGroup } from "./navigation.config";

/** Menú filtrado por los permisos del usuario. Un grupo sin ítems visibles desaparece. */
export function useSidebarItems(): NavGroup[] {
  const { has, hasAny } = useViewer();

  return useMemo(
    () =>
      NAVIGATION.map((group) => ({
        ...group,
        items: group.items.filter((item) =>
          typeof item.permission === "string" ? has(item.permission) : hasAny(item.permission),
        ),
      })).filter((group) => group.items.length > 0),
    [has, hasAny],
  );
}
