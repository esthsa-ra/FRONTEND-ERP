// src/shared/components/feedback/BulkActionsBar.tsx
//
// Barra contextual que aparece cuando se selecciona 1 o más filas de la tabla.
// Muestra el conteo de selección y botones de acción configurables.
// Diseño: barra flotante en la parte inferior o en línea

import { memo } from "react";
import {RefreshCw } from "lucide-react";
import type { ReactNode } from "react";

// ─── Tipos ─────────────────────────────────────────────────────────────────

export interface BulkAction {
  /** Clave única */
  key: string;

  /** Etiqueta visible */
  label: string;

  /** Elemento de icono */
  icon?: ReactNode;

  /** Manejador de clic: recibe las claves seleccionadas actuales */
  onClick: () => void;

  /** Color semántico: "pink" para eliminar, "blue" para CTA, "gray" para neutral */
  color?: "pink" | "blue" | "gray" | "cyan";

  /** Estado deshabilitado */
  disabled?: boolean;
}

export interface BulkActionsBarProps {
  /** Número de elementos seleccionados */
  selectedCount: number;

  /** Acciones a renderizar */
  actions: BulkAction[];

  /** Opcional: manejador para limpiar la selección */
  onClearSelection?: () => void;
}

// ─── Mapeo de colores ─────────────────────────────────────────────────────

const BULK_COLORS: Record<
  string,
  { text: string; border: string; hover: string }
> = {
  pink: {
    text: "var(--color-pink-500)",
    border: "var(--color-pink-500)",
    hover: "var(--color-pink-20)",
  },
  blue: {
    text: "var(--color-blue-500)",
    border: "var(--color-blue-500)",
    hover: "var(--color-blue-20)",
  },
  cyan: {
    text: "var(--color-cyan-500)",
    border: "var(--color-cyan-500)",
    hover: "var(--color-cyan-20)",
  },
  gray: {
    text: "var(--color-gray-500)",
    border: "var(--color-border-light)",
    hover: "var(--color-gray-20)",
  },
};

// ─── Componente ────────────────────────────────────────────────────────────

export const BulkActionsBar = memo(function BulkActionsBar({
  selectedCount,
  actions,
  onClearSelection,
}: BulkActionsBarProps) {
  if (selectedCount === 0) return null;

  return (
    <div
      className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 px-3 sm:px-4 py-2.5 rounded-lg w-full"
      style={{
        background: "var(--color-bg-main-2)",
        border: "1px solid var(--color-border-light)",
        boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
      }}
    >
      {/* Contador de selección */}
      <span
        className="text-xs sm:text-sm font-medium whitespace-nowrap text-center sm:text-left"
        style={{ color: "var(--color-text-secondary)" }}
      >
        {selectedCount} elementos seleccionados
      </span>

      {/* Separador desktop */}
      <div
        className="hidden sm:block w-px h-5"
        style={{ background: "var(--color-border-light)" }}
      />

      {/* Botones de acción */}
      <div className="flex items-center justify-center sm:justify-start gap-2 flex-wrap">
        {actions.map((action) => {
          const colors = BULK_COLORS[action.color ?? "gray"];
          return (
            <button
              key={action.key}
              type="button"
              onClick={action.onClick}
              disabled={action.disabled}
              className="
                inline-flex items-center justify-center gap-1.5
                px-3 py-1.5 text-xs sm:text-sm font-medium
                transition-all duration-150
                focus-visible:outline-none focus-visible:ring-2
                disabled:opacity-40 disabled:cursor-not-allowed
              "
              style={
                {
                  borderRadius: 0,
                  color: colors.text,
                  border: `1px solid ${colors.border}`,
                  background: "transparent",
                  "--tw-ring-color": colors.text,
                } as React.CSSProperties
              }
              onMouseEnter={(e) => {
                if (!action.disabled) {
                  e.currentTarget.style.background = colors.hover;
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
              }}
            >
              {action.icon && (
                <span className="flex items-center">{action.icon}</span>
              )}
              {action.label}
            </button>
          );
        })}

        {/* Limpiar selección */}
        {onClearSelection && (
          <button
            type="button"
            onClick={onClearSelection}
            aria-label="Clear selection"
            title="Limpiar selección"
            className="
              flex items-center justify-center w-8 h-8
              transition-colors duration-150
              focus-visible:outline-none focus-visible:ring-2
            "
            style={
              {
                borderRadius: 0,
                color: "var(--color-text-tertiary)",
                border: "1px solid var(--color-border-light)",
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
            <RefreshCw size={13} />
          </button>
        )}
      </div>
    </div>
  );
});
