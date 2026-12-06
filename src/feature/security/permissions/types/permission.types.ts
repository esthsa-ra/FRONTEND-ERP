// src/feature/security/permissions/types/permission.types.ts

/* ── Formato de respuesta del backend (PermissionResource.php) ── */
export interface ApiPermission {
  id: number;
  name: string; // ej. "personas.ver"
  guard_name?: string;
  modulo?: string | null;
  accion?: string | null;
  created_at?: string | null;
}

/* ── Formato adaptado de consumo para la UI ── */
export interface Permission extends Record<string, unknown> {
  id: number;
  /** Código único: "personas.ver" */
  name: string;
  module: string;
  action: string;
  guardName: string;
  createdAt: string | null;
}

export interface PermissionGroup {
  module: string;
  label: string;
  permissions: Permission[];
}

/** Filtros sincronizados en URL con useTableState */
export type PermissionFilters = {
  module?: string;
};
