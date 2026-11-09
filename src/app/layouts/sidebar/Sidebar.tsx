import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

import { isPathActive } from "./navigation.config";
import { SidebarGroup } from "./SidebarGroup";
import { useSidebarStore } from "./sidebar.store";
import { useSidebarItems } from "./useSidebarItems";

/**
 * Escritorio: columna fija, colapsable a solo iconos. Móvil: drawer sobre el contenido.
 * Se asume montado bajo el Header (h-14): el drawer móvil arranca en top-14.
 */
export function Sidebar() {
  const groups = useSidebarItems();
  const { pathname } = useLocation();
  const collapsed = useSidebarStore((s) => s.collapsed);
  const mobileOpen = useSidebarStore((s) => s.mobileOpen);
  const expand = useSidebarStore((s) => s.expand);
  const closeMobile = useSidebarStore((s) => s.closeMobile);

  // Por defecto se abre el grupo de la ruta actual; el usuario puede abrir/cerrar a mano
  const [manual, setManual] = useState<Record<string, boolean>>({});
  const activeGroupId = groups.find((g) => g.items.some((i) => isPathActive(pathname, i.path, i.end)))?.id;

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
          className="fixed inset-x-0 bottom-0 top-14 z-10 bg-black/40 md:hidden"
          onClick={closeMobile}
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="Navegación principal"
        data-collapsed={collapsed}
        className={`group/sidebar fixed bottom-0 left-0 top-14 z-20 w-64 shrink-0 overflow-y-auto border-r border-line bg-surface p-2 transition-transform duration-200 motion-reduce:transition-none md:static md:translate-x-0 md:transition-[width] md:data-[collapsed=true]:w-16 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <nav>
          {groups.length === 0 ? (
            <p className="px-3 py-2 text-sm text-muted">Sin opciones disponibles.</p>
          ) : (
            <ul className="space-y-1">
              {groups.map((group) => (
                <SidebarGroup
                  key={group.id}
                  group={group}
                  active={group.id === activeGroupId}
                  open={manual[group.id] ?? group.id === activeGroupId}
                  onToggle={() => {
                    // Colapsado: el clic despliega el sidebar y deja el grupo abierto
                    if (collapsed) {
                      expand();
                      setManual((prev) => ({ ...prev, [group.id]: true }));
                      return;
                    }
                    setManual((prev) => ({
                      ...prev,
                      [group.id]: !(prev[group.id] ?? group.id === activeGroupId),
                    }));
                  }}
                />
              ))}
            </ul>
          )}
        </nav>
      </aside>
    </>
  );
}
