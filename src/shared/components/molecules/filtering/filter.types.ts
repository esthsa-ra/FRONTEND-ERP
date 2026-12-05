
import type { ReactNode } from "react";

/** Configura un control de filtro mostrado en el panel desplegable. */
export interface FilterItem {
  /** Identificador estable del filtro. */
  id: string;
  /** Nombre visible del filtro. */
  label: string;
  /** Control visual que permite editar el valor. */
  component: ReactNode;
  /** Valor actual usado para derivar el chip activo. */
  value?: unknown;
  /** Texto legible que se mostrará en el chip. */
  displayValue?: string;
  /** Limpia únicamente este filtro. */
  onClear?: () => void;
}

/** Describe un filtro aplicado que puede mostrarse como chip. */
export interface ActiveFilterChip {
  /** Identificador estable del chip. */
  id: string;
  /** Nombre visible del filtro. */
  label: string;
  /** Valor legible aplicado. */
  valueLabel?: string;
  /** Elimina el filtro; si no se define, el chip es informativo. */
  onRemove?: () => void;
}

/** Estado y acciones que la barra necesita para controlar el panel de filtros. */
export interface FilterToggleProps {
  /** Indica si el panel está abierto. */
  isOpen: boolean;
  /** Cantidad de filtros activos que se muestra junto al botón. */
  activeCount: number;
  /** Cambia el estado de apertura. */
  onToggle: () => void;
  /** Identificador del panel asociado mediante aria-controls. */
  controlsId: string;
}
