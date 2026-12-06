//src/shared/components/molecules/data-display/Pagination.tsx
//funcion: Componente Pagination que permite mostrar un control de paginación con las funcionalidades de Ant Design. 
//Un Pagination es un control que permite al usuario navegar entre diferentes páginas de datos.
import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Select } from "antd";

/** Propiedades del control de paginación, disponible en modo controlado o local. */
export interface PaginationProps {
  /** Página actual, comenzando en 1. */
  current?: number;
  /** Filas por página; al definirlo, el tamaño queda controlado por el consumidor. */
  pageSize?: number;
  /** Tamaño inicial cuando el selector no está controlado. */
  initialPageSize?: number;
  /** Cantidad total de registros, también puede ser cero. */
  total?: number;
  /** Opciones del selector de filas. */
  pageSizeOptions?: number[];
  /** Notifica cambios de página o tamaño. Al cambiar el tamaño, la página es 1. */
  onChange?: (page: number, pageSize: number) => void;
  /** Muestra el selector de filas. */
  showSizeChanger?: boolean;
  /** Muestra el resumen del rango visible. */
  showTotal?: boolean;
  /** Clases adicionales para el contenedor. */
  className?: string;
}

const DEFAULT_PAGE_SIZE_OPTIONS = [5, 10, 20, 50];

function normalizePageSize(value: number | undefined): number {
  return Number.isFinite(value) && value !== undefined && value > 0
    ? Math.max(1, Math.floor(value))
    : 10;
}

/**
 * Control reutilizable de página y tamaño. Puede mantener su estado cuando
 * `current`/`pageSize` no se proporcionan o delegarlo completamente al consumidor.
 */
export function Pagination({
  current,
  pageSize,
  initialPageSize = 10,
  total = 0,
  pageSizeOptions = DEFAULT_PAGE_SIZE_OPTIONS,
  onChange,
  showSizeChanger = true,
  showTotal = true,
  className = "",
}: PaginationProps) {
  const [internalCurrent, setInternalCurrent] = useState(1);
  const [internalPageSize, setInternalPageSize] = useState(() =>
    normalizePageSize(initialPageSize),
  );

  const isCurrentControlled = current !== undefined;
  const isPageSizeControlled = pageSize !== undefined;
  const currentPage = current ?? internalCurrent;
  const currentPageSize = normalizePageSize(pageSize ?? internalPageSize);
  const safeTotal =
    Number.isFinite(total) && total >= 0 ? Math.floor(total) : 0;
  const totalPages = Math.max(1, Math.ceil(safeTotal / currentPageSize));
  const safeCurrent = Number.isFinite(currentPage)
    ? Math.min(Math.max(1, Math.floor(currentPage)), totalPages)
    : 1;

  const options = useMemo(() => {
    const validOptions = pageSizeOptions.filter(
      (option) => Number.isFinite(option) && option > 0,
    );
    if (!validOptions.includes(currentPageSize)) {
      validOptions.push(currentPageSize);
    }
    return [...new Set(validOptions)].sort((left, right) => left - right);
  }, [currentPageSize, pageSizeOptions]);

  const visiblePages = useMemo(() => {
    const pages: (number | "ellipsis")[] = [];
    if (safeTotal === 0) return pages;

    if (totalPages <= 7) {
      for (let page = 1; page <= totalPages; page++) pages.push(page);
    } else {
      pages.push(1);
      if (safeCurrent > 3) pages.push("ellipsis");

      const start = Math.max(2, safeCurrent - 1);
      const end = Math.min(totalPages - 1, safeCurrent + 1);
      for (let page = start; page <= end; page++) pages.push(page);

      if (safeCurrent < totalPages - 2) pages.push("ellipsis");
      pages.push(totalPages);
    }

    return pages;
  }, [safeCurrent, safeTotal, totalPages]);

  const handlePageChange = (nextPage: number) => {
    if (nextPage < 1 || nextPage > totalPages || nextPage === safeCurrent) {
      return;
    }

    if (!isCurrentControlled) {
      setInternalCurrent(nextPage);
    }
    onChange?.(nextPage, currentPageSize);
  };

  const handlePageSizeChange = (nextPageSize: number) => {
    const normalizedSize = normalizePageSize(nextPageSize);
    if (normalizedSize === currentPageSize) return;

    if (!isPageSizeControlled) {
      setInternalPageSize(normalizedSize);
    }
    if (!isCurrentControlled) {
      setInternalCurrent(1);
    }
    onChange?.(1, normalizedSize);
  };

  const startRecord =
    safeTotal === 0 ? 0 : (safeCurrent - 1) * currentPageSize + 1;
  const endRecord = Math.min(safeCurrent * currentPageSize, safeTotal);

  return (
    <div
      className={`
        flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 pb-2 w-full select-none
        ${className}
      `.trim()}
    >
      <div className="flex items-center gap-3 flex-wrap">
        {showSizeChanger && (
          <div className="flex items-center gap-1.5 text-xs text-[var(--ui-text-secondary)]">
            <span className="text-[var(--ui-text-tertiary)] font-medium">Filas:</span>
            <Select
              value={currentPageSize}
              onChange={handlePageSizeChange}
              size="small"
              className="w-20"
              popupMatchSelectWidth={false}
              options={options.map((option) => ({
                label: String(option),
                value: option,
              }))}
            />
          </div>
        )}


        {showTotal && (
          <span className="text-xs text-[var(--ui-text-tertiary)] hidden md:inline-block">
            {safeTotal === 0 ? (
              <>
                Mostrando{" "}
                <strong className="text-[var(--ui-text-primary)] font-medium">
                  0
                </strong>{" "}
                de{" "}
                <strong className="text-[var(--ui-text-primary)] font-medium">
                  0
                </strong>
              </>
            ) : (
              <>
                Mostrando{" "}
                <strong className="font-semibold text-[var(--ui-primary)]">
                  {startRecord}-{endRecord}
                </strong>{" "}
                de{" "}
                <strong className="text-[var(--ui-text-primary)] font-medium">
                  {safeTotal}
                </strong>{" "}
                resultados
              </>
            )}
          </span>
        )}
      </div>

      <div className="flex items-center gap-1 flex-wrap">
        <button
          type="button"
          onClick={() => handlePageChange(safeCurrent - 1)}
          disabled={safeTotal === 0 || safeCurrent <= 1}
          aria-label="Página anterior"
          title="Página anterior"
          className="
            flex items-center justify-center w-8 h-8 rounded-[var(--ui-radius-md)]
            text-[var(--ui-text-secondary)] hover:text-[var(--ui-text-primary)] hover:bg-[var(--ui-bg-muted)]
            border border-transparent hover:border-[var(--ui-border-soft)]
            transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed
          "
        >
          <ChevronLeft size={16} />
        </button>

        {visiblePages.map((page, index) => {
          if (page === "ellipsis") {
            return (
              <span
                key={`ellipsis-${index}`}
                className="flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 text-xs text-[var(--ui-text-tertiary)]"
              >
                ···
              </span>
            );
          }

          const isActive = page === safeCurrent;
          return (
            <button
              key={page}
              type="button"
              onClick={() => handlePageChange(page)}
              aria-label={`Página ${page}`}
              aria-current={isActive ? "page" : undefined}
              className={`
                flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 text-xs font-medium
                rounded-[var(--ui-radius-md)] transition-all cursor-pointer
                ${
                  isActive
                    ? "bg-[var(--ui-primary)] text-white font-semibold shadow-xs"
                    : "text-[var(--ui-text-secondary)] hover:text-[var(--ui-text-primary)] hover:bg-[var(--ui-bg-muted)]"
                }
              `}
            >
              {page}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => handlePageChange(safeCurrent + 1)}
          disabled={safeTotal === 0 || safeCurrent >= totalPages}
          aria-label="Página siguiente"
          title="Página siguiente"
          className="
            flex items-center justify-center w-8 h-8 rounded-[var(--ui-radius-md)]
            text-[var(--ui-text-secondary)] hover:text-[var(--ui-text-primary)] hover:bg-[var(--ui-bg-muted)]
            border border-transparent hover:border-[var(--ui-border-soft)]
            transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed
          "
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}

/** Alias de compatibilidad para consumidores existentes. */
export const TablePagination = Pagination;
