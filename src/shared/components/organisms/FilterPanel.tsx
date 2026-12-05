
import { useId, useState, type ReactNode } from "react";

import { ActiveFilterChips } from "@/shared/components/molecules/filtering/ActiveFilterChips";
import { FilterControls } from "@/shared/components/molecules/filtering/FilterControls";
import { Toolbar, type ToolbarProps } from "@/shared/components/organisms/Toolbar";

import type {
  ActiveFilterChip,
  FilterItem,
} from "@/shared/components/molecules/filtering/filter.types";

export type {
  ActiveFilterChip,
  FilterItem,
} from "@/shared/components/molecules/filtering/filter.types";

/** Propiedades del coordinador compartido del sistema de filtros. */
export interface FilterPanelProps {
  /** Controles disponibles para filtrar los resultados. */
  filters?: FilterItem[];
  /** Búsqueda y acciones que se presentan en la barra superior. */
  toolbar?: ToolbarProps;
  /** Cantidad de filtros activos, si la feature ya la calcula. */
  activeCount?: number;
  /** Chips activos definidos explícitamente por el consumidor. */
  activeChips?: ActiveFilterChip[];
  /** Aplica los filtros y cierra el panel. */
  onApply?: () => void;
  /** Restablece todos los filtros. */
  onReset?: () => void;
  /** Controles adicionales que se distribuyen en la grilla. */
  children?: ReactNode;
  /** Estado inicial cuando el panel no es controlado. */
  defaultOpen?: boolean;
  /** Estado de apertura externo; su presencia activa el modo controlado. */
  isOpen?: boolean;
  /** Notifica cambios de apertura en ambos modos. */
  onOpenChange?: (open: boolean) => void;
  /** Nombre accesible del panel desplegable. */
  panelTitle?: string;
  /** Clases adicionales para el contenedor. */
  className?: string;
}

/** Determina si un valor representa un filtro distinto al estado vacío. */
function hasFilterValue(value: unknown): boolean {
  return (
    value !== undefined &&
    value !== null &&
    value !== "" &&
    value !== "todos"
  );
}

/** Convierte valores simples a texto sin serializar objetos arbitrarios. */
function getDisplayValue(filter: FilterItem): string | undefined {
  if (filter.displayValue !== undefined) {
    return filter.displayValue;
  }

  const value = filter.value;

  if (
    typeof value === "string" ||
    typeof value === "number" ||
    typeof value === "boolean"
  ) {
    return String(value);
  }

  return undefined;
}

/**
 * Coordina la apertura del panel y compone la barra, los chips y los controles.
 * La feature conserva la propiedad de los valores y comunica cambios mediante callbacks.
 */
export function FilterPanel({
  filters = [],
  toolbar,
  activeCount,
  activeChips,
  onApply,
  onReset,
  children,
  defaultOpen = false,
  isOpen: controlledIsOpen,
  onOpenChange,
  panelTitle = "Filtros disponibles",
  className = "",
}: FilterPanelProps) {
  const panelId = useId();

  const [internalOpen, setInternalOpen] = useState(defaultOpen);

  const isControlled = controlledIsOpen !== undefined;
  const isPanelOpen = isControlled ? controlledIsOpen : internalOpen;

  const setPanelOpen = (open: boolean) => {
    if (!isControlled) {
      setInternalOpen(open);
    }

    onOpenChange?.(open);
  };

  const togglePanel = () => {
    setPanelOpen(!isPanelOpen);
  };

  const derivedChips: ActiveFilterChip[] =
    activeChips && activeChips.length > 0
      ? activeChips
      : filters
          .filter((filter) => hasFilterValue(filter.value))
          .map((filter) => ({
            id: filter.id,
            label: filter.label,
            valueLabel: getDisplayValue(filter),
            onRemove: filter.onClear,
          }));

  const computedActiveCount = activeCount ?? derivedChips.length;
  const hasActiveFilters = computedActiveCount > 0 || derivedChips.length > 0;

  const hasFilterControls =
    filters.length > 0 || children != null;

  const handleApply = () => {
    onApply?.();
    setPanelOpen(false);
  };

  return (
    <div className={`w-full space-y-2.5 ${className}`}>
      <Toolbar
        {...toolbar}
        filterToggle={
          hasFilterControls
            ? {
                isOpen: isPanelOpen,
                activeCount: computedActiveCount,
                onToggle: togglePanel,
                controlsId: panelId,
              }
            : undefined
        }
      />

      <ActiveFilterChips
        chips={derivedChips}
        activeCount={hasActiveFilters ? computedActiveCount : 0}
        onReset={hasActiveFilters ? onReset : undefined}
      />

      {isPanelOpen && hasFilterControls && (
        <FilterControls
          id={panelId}
          title={panelTitle}
          filters={filters}
          onReset={onReset}
          onApply={onApply ? handleApply : undefined}
        >
          {children}
        </FilterControls>
      )}
    </div>
  );
}
