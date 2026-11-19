//src/app/layouts/sidebar/SidebarGroup.tsx
//funcion: Componente del grupo de navegación del sidebar. 
// Muestra el ícono y nombre del grupo, y despliega los ítems al hacer click.
// En modo "rail" (sidebar colapsado a solo íconos), muestra un popover con los ítems.

import { ChevronDown } from "lucide-react";
import { useEffect, useRef } from "react";

import type { NavGroup } from "./navigation.config";
import { SidebarItem } from "./SidebarItem";
import { SidebarRailGroup } from "./SidebarRailGroup";

interface SidebarGroupProps {
  group: NavGroup;
  open: boolean;
  active: boolean;
  /** Sidebar colapsado en escritorio: solo ícono + popover */
  rail: boolean;
  onToggle: () => void;
}

export function SidebarGroup({ rail, ...props }: SidebarGroupProps) {
  if (rail) return <SidebarRailGroup group={props.group} active={props.active} />;
  return <ExpandedGroup {...props} />;
}

function ExpandedGroup({ group, open, active, onToggle }: Omit<SidebarGroupProps, "rail">) {
  const Icon = group.icon;
  const ref = useRef<HTMLLIElement>(null);

  // Al abrir, asegura que el grupo se vea dentro del scroll del nav (sin mover el sidebar)
  useEffect(() => {
    if (!open) return;
    const frame = requestAnimationFrame(() => {
      const el = ref.current;
      const nav = el?.closest("nav");
      if (!el || !nav) return;
      const e = el.getBoundingClientRect();
      const n = nav.getBoundingClientRect();
      if (e.bottom > n.bottom) {
        // Nunca pasarse: el botón del grupo debe quedar visible
        nav.scrollBy({ top: Math.min(e.bottom - n.bottom + 8, e.top - n.top - 4), behavior: "smooth" });
      } else if (e.top < n.top) {
        nav.scrollBy({ top: e.top - n.top - 8, behavior: "smooth" });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [open]);

  return (
    <li ref={ref}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className={[
          "relative flex h-control-lg w-full items-center gap-3 rounded-md px-3 text-sm transition-colors",
          "hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-soft",
          // Barra indicadora a la izquierda (borde del sidebar)
          "before:absolute before:-left-2 before:bottom-2 before:top-2 before:w-1 before:rounded-r-full before:bg-primary before:transition-opacity",
          active ? "font-semibold text-primary" : "font-medium text-text-secondary hover:text-foreground",
          active && !open ? "before:opacity-100" : "before:opacity-0",
        ].join(" ")}
      >
        <Icon size={18} className="shrink-0" />
        <span className="flex-1 truncate text-left">{group.label}</span>
        <ChevronDown
          size={14}
          className={`shrink-0 text-text-muted transition-transform motion-reduce:transition-none ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <ul className="ml-5 mt-1 space-y-0.5 border-l border-border pl-3">
          {group.items.map((item) => (
            <SidebarItem key={item.path} item={item} />
          ))}
        </ul>
      )}
    </li>
  );
}