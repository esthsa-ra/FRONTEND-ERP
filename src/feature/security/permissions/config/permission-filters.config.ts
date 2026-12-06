// src/feature/security/permissions/config/permission-filters.config.ts
import type { FilterField, FilterOption } from "@/shared/types/filter-field.types";

/** Filtros declarativos para el catálogo de permisos */
export const buildPermissionFilterFields = (moduleOptions: FilterOption[]): FilterField[] => [
  {
    key: "module",
    label: "Módulo",
    type: "select",
    options: moduleOptions,
    placeholder: "Todos los módulos",
  },
];
