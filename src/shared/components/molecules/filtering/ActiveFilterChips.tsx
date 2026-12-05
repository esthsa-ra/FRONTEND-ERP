import type React from "react";
import { X } from "lucide-react";
import type { ActiveFilterChip } from "@/shared/components/molecules/filtering/filter.types";

export interface ActiveFilterChipsProps {
  /** Chips de filtros activos que deben mostrarse. */
  chips: ActiveFilterChip[];
  /** Cantidad total de filtros activos. */
  activeCount: number;
  /** Elimina todos los filtros activos. */
  onReset?: () => void;
}

/** Presenta filtros activos y permite quitarlos individualmente o en conjunto. */
export const ActiveFilterChips: React.FC<ActiveFilterChipsProps> = ({
  chips,
  activeCount,
  onReset,
}) => {
  if (activeCount === 0 && chips.length === 0) return null;

  return (
    <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1.5">
      <span className="text-xs font-medium text-[var(--ui-text-secondary)]">Filtros activos:</span>

      {chips.length > 0 ? (
        <div className="flex min-w-0 flex-wrap items-center gap-1.5">
          {chips.map((chip) => (
            <span
              key={chip.id}
              className="inline-flex max-w-full items-center gap-1.5 rounded-[var(--ui-radius-full)] border border-[var(--ui-border-soft)] bg-[var(--ui-bg-muted)] px-2.5 py-1 text-xs text-[var(--ui-text-primary)]"
            >
              <span className="font-medium">{chip.label}:</span>
              <span className="max-w-32 truncate text-[var(--ui-text-secondary)]">
                {chip.valueLabel ?? "Activo"}
              </span>
              {chip.onRemove && (
                <button
                  type="button"
                  onClick={chip.onRemove}
                  aria-label={`Quitar filtro ${chip.label}`}
                  title={`Quitar filtro ${chip.label}`}
                  className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[var(--ui-text-tertiary)] transition-colors hover:bg-[var(--ui-border-soft)] hover:text-[var(--ui-text-primary)]"
                >
                  <X size={11} aria-hidden="true" />
                </button>
              )}
            </span>
          ))}
        </div>
      ) : (
        <span className="text-xs text-[var(--ui-text-tertiary)]">
          {activeCount} {activeCount === 1 ? "filtro aplicado" : "filtros aplicados"}
        </span>
      )}

      {onReset && (
        <button
          type="button"
          onClick={onReset}
          className="text-xs font-medium text-[var(--ui-text-secondary)] transition-colors hover:text-[var(--ui-danger)]"
        >
          Limpiar todos
        </button>
      )}
    </div>
  );
};
