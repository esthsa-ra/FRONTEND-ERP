//src/app/layouts/sidebar/SidebarRailGroup.tsx
//funcion: Componente del grupo de navegación del sidebar en modo "rail" 
// (sidebar colapsado a solo íconos).
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { NavLink } from "react-router-dom";

import type { NavGroup } from "./navigation.config";

interface SidebarRailGroupProps {
  group: NavGroup;
  active: boolean;
}

type Timer = ReturnType<typeof setTimeout> | null;

/**
 * Sidebar colapsado: ícono + popover flotante con los hijos.
 * Va en un portal con position:fixed para que no lo recorte el scroll del nav.
 */
export function SidebarRailGroup({ group, active }: SidebarRailGroupProps) {
  const Icon = group.icon;
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ top: 0, left: 0 });
  const triggerRef = useRef<HTMLButtonElement>(null);
  const enterTimer = useRef<Timer>(null);
  const leaveTimer = useRef<Timer>(null);

  const clearTimers = () => {
    if (enterTimer.current) clearTimeout(enterTimer.current);
    if (leaveTimer.current) clearTimeout(leaveTimer.current);
  };

  const updatePosition = useCallback(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;
    const rect = trigger.getBoundingClientRect();
    // El popover sale pegado al borde derecho del sidebar, alineado con el ícono
    const asideRight = trigger.closest("aside")?.getBoundingClientRect().right ?? rect.right;
    setPos({ top: rect.top, left: asideRight + 6 });
  }, []);

  const scheduleOpen = () => {
    clearTimers();
    enterTimer.current = setTimeout(() => {
      updatePosition();
      setOpen(true);
    }, 80);
  };

  // Retraso al cerrar para poder mover el mouse hasta el popover
  const scheduleClose = () => {
    clearTimers();
    leaveTimer.current = setTimeout(() => setOpen(false), 200);
  };

  const cancelClose = () => {
    if (leaveTimer.current) clearTimeout(leaveTimer.current);
  };

  useEffect(() => clearTimers, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const nav = triggerRef.current?.closest("nav");
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", updatePosition);
    nav?.addEventListener("scroll", updatePosition);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", updatePosition);
      nav?.removeEventListener("scroll", updatePosition);
    };
  }, [open, updatePosition]);

  return (
    <li onMouseEnter={scheduleOpen} onMouseLeave={scheduleClose}>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={group.label}
        onClick={() => {
          clearTimers();
          updatePosition();
          setOpen((v) => !v);
        }}
        className={[
          "relative grid h-control-lg w-full place-items-center rounded-md transition-colors",
          "hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-soft",
          "before:absolute before:-left-2 before:bottom-2 before:top-2 before:w-1 before:rounded-r-full before:bg-primary before:transition-opacity",
          active ? "bg-primary-soft text-primary before:opacity-100" : "text-text-secondary before:opacity-0",
        ].join(" ")}
      >
        <Icon size={18} />
      </button>

      {open &&
        createPortal(
          <div
            role="menu"
            aria-label={group.label}
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
            style={{ top: pos.top, left: pos.left, maxHeight: `calc(100dvh - ${pos.top}px - 16px)` }}
            className="fixed z-50 min-w-56 overflow-y-auto rounded-lg border border-border bg-elevated p-1.5 shadow-2xl"
          >
            <p className="px-3 pb-1 pt-2 text-xs font-bold uppercase tracking-wide text-foreground">{group.label}</p>
            <div className="mx-2 mb-1.5 mt-1 h-px bg-border" />
            <ul className="space-y-0.5">
              {group.items.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    end={item.end}
                    role="menuitem"
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      [
                        "relative block h-control-md whitespace-nowrap rounded-md px-3 text-sm leading-[2rem] transition-colors",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-soft",
                        "before:absolute before:-left-1.5 before:bottom-1.5 before:top-1.5 before:w-1 before:rounded-r-full before:bg-primary before:transition-opacity",
                        isActive
                          ? "bg-primary-soft font-semibold text-primary before:opacity-100"
                          : "text-text-secondary before:opacity-0 hover:bg-muted hover:text-foreground",
                      ].join(" ")
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>,
          document.body,
        )}
    </li>
  );
}