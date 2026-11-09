import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Link } from "react-router-dom";

export interface DropdownTriggerProps {
  id: string;
  "aria-haspopup": "true";
  "aria-expanded": boolean;
  "aria-controls": string;
  onClick: () => void;
}

interface DropdownProps {
  /** Pinta el botón disparador; recibe los atributos de accesibilidad ya listos */
  renderTrigger: (props: DropdownTriggerProps, state: { open: boolean }) => ReactNode;
  /** Contenido del panel. Como función recibe close() para cerrarse al elegir una opción */
  children: ReactNode | ((api: { close: () => void }) => ReactNode);
  align?: "start" | "end";
  panelClassName?: string;
}

/**
 * Popover propio: se cierra con Escape (devolviendo el foco al botón) y al hacer clic fuera.
 * Sin dependencias; el panel nunca se sale de la pantalla en móvil (max-w).
 */
export function Dropdown({ renderTrigger, children, align = "end", panelClassName = "" }: DropdownProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const baseId = useId();
  const panelId = `${baseId}-panel`;

  const close = useCallback(() => setOpen(false), []);
  const toggle = useCallback(() => setOpen((value) => !value), []);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      rootRef.current?.querySelector<HTMLElement>("[aria-haspopup]")?.focus();
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      {renderTrigger(
        {
          id: `${baseId}-trigger`,
          "aria-haspopup": "true",
          "aria-expanded": open,
          "aria-controls": panelId,
          onClick: toggle,
        },
        { open },
      )}

      {open && (
        <div
          id={panelId}
          className={`absolute z-50 mt-2 min-w-56 max-w-[calc(100vw-1rem)] rounded-lg border border-border bg-elevated p-1.5 shadow-2xl ${
            align === "end" ? "right-0" : "left-0"
          } ${panelClassName}`}
        >
          {typeof children === "function" ? children({ close }) : children}
        </div>
      )}
    </div>
  );
}

interface DropdownItemProps {
  children: ReactNode;
  icon?: ReactNode;
  /** Si se pasa, se renderiza como enlace de React Router */
  to?: string;
  onClick?: () => void;
  selected?: boolean;
  disabled?: boolean;
  /** Acción destructiva (ej. cerrar sesión): hover en color de peligro */
  danger?: boolean;
}

const baseItemClass = [
  "relative flex min-h-control-md w-full items-center gap-2.5 rounded-md px-3 py-1.5 text-left text-sm transition-colors",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-soft",
  "disabled:cursor-not-allowed disabled:opacity-50",
  // Barra indicadora a la izquierda, igual que el sidebar
  "before:absolute before:-left-1.5 before:bottom-1.5 before:top-1.5 before:w-1 before:rounded-r-full before:bg-primary before:opacity-0 before:transition-opacity",
  // Seleccionado
  "aria-[current=true]:bg-primary-soft aria-[current=true]:font-semibold aria-[current=true]:text-primary aria-[current=true]:before:opacity-100",
].join(" ");

const normalClass = "text-text-secondary hover:bg-muted hover:text-foreground";
const dangerClass = "text-text-secondary hover:bg-danger/10 hover:text-danger";

export function DropdownItem({ children, icon, to, onClick, selected, disabled, danger }: DropdownItemProps) {
  const itemClass = `${baseItemClass} ${danger ? dangerClass : normalClass}`;

  const content = (
    <>
      {icon && (
        <span
          className={`shrink-0 transition-colors ${
            selected ? "text-primary" : danger ? "text-current" : "text-text-muted"
          }`}
        >
          {icon}
        </span>
      )}
      <span className="min-w-0 flex-1 truncate">{children}</span>
    </>
  );

  if (to) {
    return (
      <Link to={to} onClick={onClick} className={itemClass}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-current={selected ? "true" : undefined}
      className={itemClass}
    >
      {content}
    </button>
  );
}