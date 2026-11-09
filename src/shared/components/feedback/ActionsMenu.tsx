// src/shared/components/ui/ActionsMenu.tsx
//
// Acciones a nivel de fila para tablas. Muestra hasta un umbral configurable
// de botones de icono en línea; desborda el resto en un menú desplegable "···".
// Utilizado por la DataTable de cada módulo para operaciones CRUD por fila.
//
//   create/view/edit-view → blue-500
//   edit/modify           → pink-500 (per Colores.md: Editar is a modifying action)
//   delete/deactivate     → pink-500
//   activate/download     → cyan-500
//   neutral/other         → gray-500

import { memo, useState, useCallback } from "react";
import { Dropdown } from "antd";
import { MoreHorizontal } from "lucide-react";
import type { ReactNode } from "react";

// ─── Sistema de Colores de Acciones ───────────────────────────────────────────────────

export type ActionColor = "blue" | "pink" | "cyan" | "gray";

const ACTION_COLOR_MAP: Record<ActionColor, { base: string; hover: string }> = {
  blue: {
    base: "var(--color-blue-500)",
    hover: "var(--color-blue-20)",
  },
  pink: {
    base: "var(--color-pink-500)",
    hover: "var(--color-pink-20)",
  },
  cyan: {
    base: "var(--color-cyan-500)",
    hover: "var(--color-cyan-20)",
  },
  gray: {
    base: "var(--color-gray-500)",
    hover: "var(--color-gray-20)",
  },
};

// ─── Tipos ─────────────────────────────────────────────────────────────────

export interface ActionItem {
  /** Clave única para la acción */
  key: string;

  /** Etiqueta de visualización */
  label: string;

  /** Elemento de icono Lucide (p. ej. <Plus size={14} />) */
  icon: ReactNode;

  /** Controlador de acción */
  onClick: () => void;

  /** Color semántico */
  color?: ActionColor;

  /** Si es verdadero, la acción no es interactiva */
  disabled?: boolean;
}

export interface ActionsMenuProps {
  /** Lista de acciones disponibles */
  actions: ActionItem[];

  /** Número máximo de acciones visibles en línea antes de colapsar a "···". Por defecto: 4 */
  inlineThreshold?: number;

  /** Si es verdadero, obliga a las acciones a renderizarse en línea (desactiva el colapso a "···"). Útil para registros inactivos. */
  isInactive?: boolean;
}

// ─── Botón de Acción en Línea ──────────────────────────────────────────────────

const InlineActionButton = memo(function InlineActionButton({
  action,
}: {
  action: ActionItem;
}) {
  const colors = ACTION_COLOR_MAP[action.color ?? "gray"];

  return (
    <button
      type="button"
      onClick={action.onClick}
      disabled={action.disabled}
      title={action.label}
      aria-label={action.label}
      className="
        group relative flex items-center justify-center w-8 h-8
        transition-all duration-150 z-[100]
        focus-visible:outline-none focus-visible:ring-2
        disabled:opacity-40 disabled:cursor-not-allowed
      "
      style={
        {
          borderRadius: 0,
          color: colors.base,
          "--tw-ring-color": colors.base,
        } as React.CSSProperties
      }
      onMouseEnter={(e) => {
        if (!action.disabled) {
          e.currentTarget.style.backgroundColor = colors.hover;
        }
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = "transparent";
      }}
    >
      {action.icon}

      {/* Información flotante */}
      <span
        className="
        absolute bottom-full mb-2 left-1/2 -translate-x-1/2 
        px-2.5 py-1.5 bg-[var(--color-bg-main-1)] border border-[var(--color-border-light)] 
        rounded-md text-xs font-medium text-[var(--color-text-primary)] shadow-sm 
        whitespace-nowrap opacity-0 invisible group-hover:opacity-100 group-hover:visible 
        translate-y-1 group-hover:translate-y-0 transition-all duration-200 z-[100] pointer-events-none
      "
      >
        {action.label}
      </span>
      
    </button>
  );
});

// ─── Elemento del Menú Desplegable ────────────────────────────────────────────────────

const DropdownMenuItem = memo(function DropdownMenuItem({
  action,
  onClose,
}: {
  action: ActionItem;
  onClose: () => void;
}) {
  const colors = ACTION_COLOR_MAP[action.color ?? "gray"];

  return (
    <button
      type="button"
      onClick={() => {
        action.onClick();
        onClose();
      }}
      disabled={action.disabled}
      className="
        flex items-center gap-2.5 w-full px-3 py-2
        text-xs sm:text-sm font-medium text-left
        transition-all duration-150
        focus-visible:outline-none focus-visible:ring-2
        disabled:opacity-40 disabled:cursor-not-allowed
      "
      style={
        {
          borderRadius: 0,
          color: colors.base,
          "--tw-ring-color": colors.base,
        } as React.CSSProperties
      }
      onMouseEnter={(e) => {
        if (!action.disabled) {
          e.currentTarget.style.backgroundColor = colors.hover;
        }
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = "transparent";
      }}
    >
      <span className="flex items-center" style={{ color: colors.base }}>
        {action.icon}
      </span>
      {action.label}
    </button>
  );
});

// ─── Componente Principal ────────────────────────────────────────────────────

export const ActionsMenu = memo(function ActionsMenu({
  actions,
  inlineThreshold = 4,
  isInactive = false,
}: ActionsMenuProps) {
  const [open, setOpen] = useState(false);

  const handleClose = useCallback(() => setOpen(false), []);

  // Si todas las acciones caben en línea, renderizarlas directamente
  // Los registros inactivos ignoran el umbral y fuerzan el modo en línea.
  const shouldCollapse = !isInactive && actions.length > inlineThreshold;

  if (!shouldCollapse) {
    return (
      <div className="flex items-center justify-center gap-0.5 w-full">
        {actions.map((action) => (
          <InlineActionButton key={action.key} action={action} />
        ))}
      </div>
    );
  }

  // Mostrar TODAS las acciones en el menú desplegable si superamos el umbral o estamos en modo móvil
  return (
    <div className="flex items-center justify-center w-full">
      <Dropdown
        trigger={["click"]}
        open={open}
        onOpenChange={setOpen}
        placement="bottomRight"
        dropdownRender={() => (
          <div
            role="menu"
            className="
              min-w-[160px] p-1 rounded-lg
              shadow-lg
            "
            style={{
              background: "var(--color-bg-main-2)",
              border: "1px solid var(--color-border-light)",
              boxShadow:
                "0 8px 24px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.08)",
            }}
          >
            {actions.map((action) => (
              <DropdownMenuItem
                key={action.key}
                action={action}
                onClose={handleClose}
              />
            ))}
          </div>
        )}
      >
        <button
          type="button"
          aria-label="More actions"
          aria-expanded={open}
          aria-haspopup="menu"
          className="
            flex items-center justify-center w-8 h-8
            transition-all duration-150
            focus-visible:outline-none focus-visible:ring-2
          "
          style={
            {
              borderRadius: 0,
              color: "var(--color-text-tertiary)",
              "--tw-ring-color": "var(--color-gray-500)",
            } as React.CSSProperties
          }
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor =
              "var(--color-text-quaternary)";
            e.currentTarget.style.color = "var(--color-text-primary)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "transparent";
            e.currentTarget.style.color = "var(--color-text-tertiary)";
          }}
        >
          <MoreHorizontal size={16} />
        </button>
      </Dropdown>
    </div>
  );
});
