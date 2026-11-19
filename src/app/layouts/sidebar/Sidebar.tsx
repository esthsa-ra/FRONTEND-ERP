//src/app/layouts/sidebar/Sidebar.tsx
//funcion: Componente del sidebar (menú lateral) de la aplicación. 
// Se adapta a escritorio (columna fija, colapsable a solo iconos)
//  y móvil (drawer sobre el contenido).
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

import { isPathActive } from "./navigation.config";
import { SidebarGroup } from "./SidebarGroup";
import { useSidebarStore } from "./sidebar.store";
import { useSidebarItems } from "./useSidebarItems";

/** ¿Estamos en escritorio? (md = 768px, igual que los breakpoints de Tailwind) */
function useIsDesktop() {
  const [matches, setMatches] = useState(() => window.matchMedia("(min-width: 768px)").matches);

  useEffect(() => {
    const mql = window.matchMedia("(min-width: 768px)");
    const onChange = () => setMatches(mql.matches);
    onChange();
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return matches;
}

/**
 * Escritorio: columna fija, colapsable a solo iconos (con popover). Móvil: drawer sobre el contenido.
 * Se asume montado bajo el Header (h-14): el drawer móvil arranca en top-14.
 */
export function Sidebar() {
  const groups = useSidebarItems();
  const { pathname } = useLocation();
  const collapsed = useSidebarStore((s) => s.collapsed);
  const mobileOpen = useSidebarStore((s) => s.mobileOpen);
  const closeMobile = useSidebarStore((s) => s.closeMobile);
  const isDesktop = useIsDesktop();

  // Modo "riel": solo íconos + popover (solo escritorio)
  const rail = collapsed && isDesktop;

  const activeGroupId = groups.find((g) => g.items.some((i) => isPathActive(pathname, i.path, i.end)))?.id;

  // Acordeón: un solo grupo abierto a la vez. Al cambiar de grupo por ruta, se abre el de la ruta.
  const [openId, setOpenId] = useState<string | null>(activeGroupId ?? null);
  useEffect(() => {
    setOpenId(activeGroupId ?? null);
  }, [activeGroupId]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && closeMobile();
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen, closeMobile]);

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-x-0 bottom-0 top-14 z-10 bg-black/50 backdrop-blur-[3px] md:hidden"
          onClick={closeMobile}
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="Navegación principal"
        data-collapsed={collapsed}
        className={`fixed bottom-0 left-0 top-14 z-20 flex w-64 shrink-0 flex-col overflow-hidden border-r border-border bg-sidebar shadow-2xl transition-transform duration-200 motion-reduce:transition-none md:static md:translate-x-0 md:shadow-none md:transition-[width] md:data-[collapsed=true]:w-16 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Solo el nav hace scroll; el sidebar en sí nunca se mueve */}
        <nav className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-2 py-3 [scrollbar-width:thin]">
          {groups.length === 0 ? (
            <p className="px-3 py-2 text-sm text-text-secondary">Sin opciones disponibles.</p>
          ) : (
            <ul className="space-y-1">
              {groups.map((group) => (
                <SidebarGroup
                  key={group.id}
                  group={group}
                  rail={rail}
                  active={group.id === activeGroupId}
                  open={openId === group.id}
                  onToggle={() => setOpenId((prev) => (prev === group.id ? null : group.id))}
                />
              ))}
            </ul>
          )}
        </nav>
      </aside>
    </>
  );
}