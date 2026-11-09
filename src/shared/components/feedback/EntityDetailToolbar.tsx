// src/shared/components/feedback/EntityDetailToolbar.tsx
//
// Barra de herramientas para subpestañas de detalle de entidad (Contactos, Direcciones, Archivos, Auditorías).
//lo que etsa debajo de las tabs 
// Características:
//   · Título (ej. "Detalle de Contactos")
//   · Iconos para alternar entre cuadrícula/lista
//   · Icono de filtro
//   · Campo de búsqueda
//   · Botón de acción principal (ej. "Nuevo Contacto")
//
// Sin lógica específica del módulo: todo se maneja por props.

import { memo, useCallback } from "react";
import { LayoutGrid, List, Search } from "lucide-react";
import type { ReactNode } from "react";

// ─── Tipos ─────────────────────────────────────────────────────────────────

export type DetailViewMode = "grid" | "list";

export interface EntityDetailToolbarProps {
  /** Título de la sección (ej. "Detalle de Contactos") */
  title: string;
  /** Modo de vista actual */
  viewMode: DetailViewMode;
  /** Se ejecuta cuando cambia el modo de vista */
  onViewModeChange: (mode: DetailViewMode) => void;
  /** Valor actual de búsqueda */
  searchValue: string;
  /** Se ejecuta al cambiar el campo de búsqueda */
  onSearchChange: (value: string) => void;
  /** Placeholder de búsqueda */
  searchPlaceholder?: string;
  /** Etiqueta del botón de acción principal (ej. "Nuevo Contacto") */
  actionLabel?: string;
  /** Icono del botón de acción principal */
  actionIcon?: ReactNode;
  /** Se ejecuta cuando se pulsa el botón de acción principal */
  onAction?: () => void;
  /** Se ejecuta cuando se pulsa el icono de filtro */
  onFilter?: () => void;
  /** Oculta el selector de vista */
  hideViewToggle?: boolean;
}

// ─── Componente ─────────────────────────────────────────────────────────────

export const EntityDetailToolbar = memo(function EntityDetailToolbar({
  title,
  viewMode,
  onViewModeChange,
  searchValue,
  onSearchChange,
  searchPlaceholder = "Buscar...",
  actionLabel,
  actionIcon,
  onAction,
  hideViewToggle = false,
}: EntityDetailToolbarProps) {
  const handleGridClick = useCallback(
    () => onViewModeChange("grid"),
    [onViewModeChange],
  );
  const handleListClick = useCallback(
    () => onViewModeChange("list"),
    [onViewModeChange],
  );

  return (
    <div className="flex flex-col gap-3">
      {/* Fila 1: título */}
      <h2
        className="text-base font-semibold"
        style={{ color: "var(--color-text-primary)" }}
      >
        {title}
      </h2>

      {/* Fila 2: selector + filtro + búsqueda + acción */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 w-full">
        {/* Izquierda: selector + filtro */}
        <div className="flex items-center gap-2">
          {!hideViewToggle && (
            <div
              className="flex items-center overflow-hidden"
              style={{
                borderRadius: 0,
                border: "1px solid var(--color-border-light)",
              }}
            >
              <button
                type="button"
                onClick={handleGridClick}
                aria-label="Grid view"
                className="
                  flex items-center justify-center w-8 h-8
                  transition-colors duration-150 cursor-pointer border-none
                "
                style={{
                  borderRadius: 0,
                  background:
                    viewMode === "grid"
                      ? "var(--color-blue-20)"
                      : "transparent",
                  color:
                    viewMode === "grid"
                      ? "var(--color-blue-500)"
                      : "var(--color-text-tertiary)",
                }}
              >
                <LayoutGrid size={15} />
              </button>
              <button
                type="button"
                onClick={handleListClick}
                aria-label="List view"
                className="
                  flex items-center justify-center w-8 h-8
                  transition-colors duration-150 cursor-pointer border-none
                "
                style={{
                  borderRadius: 0,
                  background:
                    viewMode === "list"
                      ? "var(--color-blue-20)"
                      : "transparent",
                  color:
                    viewMode === "list"
                      ? "var(--color-blue-500)"
                      : "var(--color-text-tertiary)",
                }}
              >
                <List size={15} />
              </button>
            </div>
          )}
        </div>

        {/* Derecha: búsqueda + botón de acción */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
          {/* Campo de búsqueda */}
          <div
            className="flex items-center gap-2 px-3 py-1.5 w-full sm:w-56"
            style={{
              borderRadius: "6px",
              border: "1px solid var(--color-border-light)",
              background: "var(--color-bg-main-1)",
            }}
          >
            <Search
              size={15}
              style={{
                color: "var(--color-text-tertiary)",
                flexShrink: 0,
              }}
            />
            <input
              type="text"
              value={searchValue}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={searchPlaceholder}
              className="
                flex-1 bg-transparent border-none outline-none
                text-xs sm:text-sm placeholder:text-text-tertiary
              "
              style={{ color: "var(--color-text-secondary)" }}
              aria-label={searchPlaceholder}
            />
          </div>

          {/* Botón de acción principal */}
          {onAction && actionLabel && (
            <button
              type="button"
              onClick={onAction}
              className="
                inline-flex items-center justify-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium
                transition-all duration-200 cursor-pointer
              "
              style={{
                borderRadius: 0,
                background: "transparent",
                color: "var(--color-blue-500)",
                border: "1px solid var(--color-blue-500)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--color-blue-20)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
              }}
            >
              {actionIcon}
              {actionLabel}
            </button>
          )}
        </div>
      </div>
    </div>
  );
});
