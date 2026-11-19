//src/app/layouts/sidebar/SidebarItem.tsx
//funcion: Componente del ítem de navegación del sidebar. 
// Muestra el nombre del ítem y resalta si es la ruta activa. 
// Al hacer click, navega a la ruta correspondiente y cierra el drawer móvil si está abierto.
import { NavLink } from "react-router-dom";

import type { NavItem } from "./navigation.config";
import { useSidebarStore } from "./sidebar.store";

export function SidebarItem({ item }: { item: NavItem }) {
  const closeMobile = useSidebarStore((s) => s.closeMobile);

  return (
    <li>
      <NavLink
        to={item.path}
        end={item.end}
        onClick={closeMobile}
        className={({ isActive }) =>
          [
            "relative block h-control-md truncate rounded-md px-3 text-sm leading-[2rem] transition-colors",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-soft",
            // Barra indicadora centrada sobre la línea vertical del grupo
            "before:absolute before:-left-[14.5px] before:bottom-1.5 before:top-1.5 before:w-1 before:rounded-full before:bg-primary before:transition-opacity",
            isActive
              ? "bg-primary-soft font-semibold text-primary before:opacity-100"
              : "text-text-secondary before:opacity-0 hover:bg-muted hover:text-foreground",
          ].join(" ")
        }
      >
        {item.label}
      </NavLink>
    </li>
  );
}