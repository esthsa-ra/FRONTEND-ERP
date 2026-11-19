//src/shared/types/filter-field.types.ts
//funcion filter-field.types: Define tipos y estructuras de datos para campos de filtro en la aplicación. 
//Incluye definiciones para diferentes tipos de campos de filtro, opciones de filtro y chips de filtro, 
//facilitando la creación y gestión de filtros en la interfaz de usuario.

/** Valores escalares: se pueden guardar en la URL (useUrlState) */
export type FilterValue = string | number | boolean | undefined;

export interface FilterOption {
  label: string;
  value: string | number;
}

interface FilterFieldBase {
  key: string;
  label: string;
  /** inline = visible en la barra; modal = dentro del panel de filtros */
  placement?: "inline" | "modal";
}

export interface TextFilterField extends FilterFieldBase {
  type: "text";
  placeholder?: string;
}

export interface SelectFilterField extends FilterFieldBase {
  type: "select";
  options: FilterOption[];
  placeholder?: string;
}

export interface BooleanFilterField extends FilterFieldBase {
  type: "boolean";
  trueLabel?: string;
  falseLabel?: string;
}

/** Ocupa dos claves del estado: fromKey y toKey (YYYY-MM-DD) */
export interface DateRangeFilterField extends FilterFieldBase {
  type: "date-range";
  fromKey: string;
  toKey: string;
}

export type FilterField =
  | TextFilterField
  | SelectFilterField
  | BooleanFilterField
  | DateRangeFilterField;

// Compatibilidad con componentes legacy
export type FilterFieldOption = FilterOption;
export type FilterFieldConfig = FilterField & {
  id?: string;
  emptyValue?: string;
  options?: FilterOption[];
};

export interface FilterChip {
  id: string;
  label: string;
  valueLabel: string;
  /** Claves que se limpian al quitar el chip */
  keys: string[];
}
