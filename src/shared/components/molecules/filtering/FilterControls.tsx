
import type { ReactNode } from "react";
import { Check, RotateCcw } from "lucide-react";

import { Button } from "@/shared/components/atoms/Button";
import type { FilterItem } from "@/shared/components/molecules/filtering/filter.types";

export interface FilterControlsProps {
  /** Identificador que enlaza el panel con el botón que lo abre. */
  id: string;
  /** Nombre accesible de la región de controles. */
  title: string;
  /** Controles de filtro configurados por la feature. */
  filters: FilterItem[];
  /** Controles adicionales compuestos por el consumidor. */
  children?: ReactNode;
  /** Restablece los filtros. */
  onReset?: () => void;
  /** Aplica los filtros configurados. */
  onApply?: () => void;
}

/** Organiza los controles de filtro y sus acciones en el panel desplegable. */
export function FilterControls({
  id,
  title,
  filters,
  children,
  onReset,
  onApply,
}: FilterControlsProps) {
  const hasActions = Boolean(onReset || onApply);

  return (
    <section
      id={id}
      aria-label={title}
      className="space-y-4 rounded-[var(--ui-radius-lg)] bg-[var(--ui-bg-surface)] p-3 ui-border shadow-xs sm:p-4"
    >
      <div className="grid grid-cols-1 items-end gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filters.map((filter) => (
          <div key={filter.id} className="flex w-full flex-col justify-end">
            {filter.component}
          </div>
        ))}

        {children}
      </div>

      {hasActions && (
        <div className="flex justify-end gap-2 border-t border-[var(--ui-border-soft)] pt-3">
          {onReset && (
            <Button
              size="small"
              variant="secondary"
              icon={<RotateCcw size={13} />}
              onClick={onReset}
              tooltip="Restablecer todos los filtros"
            >
              Restablecer
            </Button>
          )}

          {onApply && (
            <Button
              size="small"
              variant="primary"
              icon={<Check size={14} />}
              onClick={onApply}
            >
              Aplicar filtros
            </Button>
          )}
        </div>
      )}
    </section>
  );
}
