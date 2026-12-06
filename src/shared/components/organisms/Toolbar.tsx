import type { ReactNode } from "react";
import {
  ChevronDown,
  RefreshCw,
  SlidersHorizontal,
} from "lucide-react";

import { Button } from "@/shared/components/atoms/Button";
import { SearchInput } from "@/shared/components/molecules/forms/SearchInput";
import type { FilterToggleProps } from "@/shared/components/molecules/filtering/filter.types";

/** Props de la barra compartida de búsqueda, filtros y acciones. */
export interface ToolbarProps {
  /** Valor actual de la búsqueda. */
  searchValue?: string;
  /** Notifica cambios de búsqueda; al definirlo, se muestra el buscador. */
  onSearchChange?: (value: string) => void;
  /** Texto orientativo del buscador. */
  searchPlaceholder?: string;
  /** Número de resultados visibles si no se proporciona un rango de paginación. */
  shownCount?: number;
  /** Número total de resultados. */
  totalCount?: number;
  /** Página actual para mostrar el mismo rango que el control de paginación. */
  currentPage?: number;
  /** Tamaño de página para mostrar el mismo rango que el control de paginación. */
  pageSize?: number;
  /** Actualiza los datos de la lista. */
  onRefresh?: () => void;
  /** Indica que la actualización está en curso. */
  isRefreshing?: boolean;
  /** Acciones específicas que deben aparecer junto a los controles. */
  actions?: ReactNode;
  /** Contenido adicional junto a las acciones. */
  children?: ReactNode;
  /** Clases adicionales para la barra. */
  className?: string;
  /** Control opcional para abrir o cerrar los filtros. */
  filterToggle?: FilterToggleProps;
}

/**
 * Organiza búsqueda, filtros, conteo de resultados y acciones de una lista.
 * No conoce datos de dominio; recibe su estado y callbacks desde el consumidor.
 */
export function Toolbar({
  searchValue = "",
  onSearchChange,
  searchPlaceholder = "Buscar...",
  shownCount,
  totalCount,
  currentPage,
  pageSize,
  onRefresh,
  isRefreshing = false,
  actions,
  children,
  className = "",
  filterToggle,
}: ToolbarProps) {
  const hasCountInfo = totalCount !== undefined;
  const safeTotal =
    Number.isFinite(totalCount) && totalCount !== undefined && totalCount >= 0
      ? Math.floor(totalCount)
      : 0;
  const safeShownCount =
    Number.isFinite(shownCount) && shownCount !== undefined && shownCount >= 0
      ? Math.floor(shownCount)
      : 0;
  const safePageSize =
    Number.isFinite(pageSize) && pageSize !== undefined && pageSize > 0
      ? Math.max(1, Math.floor(pageSize))
      : 10;
  const totalPages = Math.max(1, Math.ceil(safeTotal / safePageSize));
  const safeCurrentPage =
    Number.isFinite(currentPage) && currentPage !== undefined
      ? Math.min(Math.max(1, Math.floor(currentPage)), totalPages)
      : 1;
  const startRecord =
    safeTotal === 0 ? 0 : (safeCurrentPage - 1) * safePageSize + 1;
  const endRecord = Math.min(safeCurrentPage * safePageSize, safeTotal);
  const hasPageRange = currentPage !== undefined && pageSize !== undefined;
  const countLabel = hasPageRange
    ? safeTotal === 0
      ? "0"
      : `${startRecord}-${endRecord}`
    : String(safeShownCount).padStart(2, "0");

  return (
    <div
      className={`flex w-full flex-col gap-2 sm:flex-row sm:items-center sm:justify-between ${className}`.trim()}
    >
      <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center">
        {onSearchChange && (
          <div className="w-full min-w-0 sm:w-56 md:w-72">
            <SearchInput
              value={searchValue}
              onSearchChange={onSearchChange}
              placeholder={searchPlaceholder}
            />
          </div>
        )}

        {hasCountInfo && (
          <span className="text-xs text-[var(--ui-text-secondary)]">
            Mostrando{" "}
            <strong className="font-semibold text-[var(--ui-primary)]">
              {countLabel}
            </strong>{" "}
            de{" "}
            <strong className="text-[var(--ui-text-primary)]">
              {safeTotal}
            </strong>{" "}
            resultados
          </span>
        )}
      </div>

      <div className="flex shrink-0 items-center justify-end gap-2">
        {filterToggle && (
          <button
            type="button"
            onClick={filterToggle.onToggle}
            aria-expanded={filterToggle.isOpen}
            aria-controls={filterToggle.controlsId}
            className={`
              inline-flex h-8 items-center gap-2 rounded-[var(--ui-radius-md)] border px-3
              text-xs font-medium transition-colors
              ${
                filterToggle.isOpen
                  ? "border-[var(--ui-secondary)] bg-[var(--ui-secondary-soft)] text-[var(--ui-secondary)]"
                  : "border-[var(--ui-border-soft)] bg-[var(--ui-bg-muted)] text-[var(--ui-text-primary)] hover:border-[var(--ui-border-medium)] hover:bg-[var(--ui-bg-surface)]"
              }
            `}
          >
            <SlidersHorizontal size={14} aria-hidden="true" />
            <span>Filtros</span>

            {filterToggle.activeCount > 0 && (
              <span className="inline-flex min-w-4 items-center justify-center rounded-full bg-[var(--ui-primary)] px-1 text-[var(--ui-primary-contrast)]">
                {filterToggle.activeCount}
              </span>
            )}

            <ChevronDown
              size={14}
              aria-hidden="true"
              className={`transition-transform ${
                filterToggle.isOpen ? "rotate-180" : ""
              }`}
            />
          </button>
        )}

        {onRefresh && (
          <Button
            variant="text"
            size="small"
            disabled={isRefreshing}
            onClick={onRefresh}
            tooltip={isRefreshing ? "Actualizando datos..." : "Actualizar datos"}
            aria-label={isRefreshing ? "Actualizando datos" : "Actualizar datos"}
            className="h-8 w-8 text-[var(--ui-text-secondary)] hover:bg-[var(--ui-bg-muted)] hover:text-[var(--ui-primary)]"
            icon={
              <RefreshCw
                size={14}
                className={isRefreshing ? "animate-spin text-[var(--ui-primary)]" : ""}
              />
            }
          />
        )}

        {(actions || children) && (
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            {actions}
            {children}
          </div>
        )}
      </div>
    </div>
  );
}
