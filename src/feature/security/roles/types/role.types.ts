// src/feature/security/roles/types/role.types.ts

/* ── Formato devuelto por Laravel (RoleResource.php) ── */
export interface ApiRole {
  id: number;
  name: string;
  guard_name?: string;
  sucursal_actual?: number;
  permissions?: Array<{
    id: number;
    name: string;
    guard_name?: string;
    modulo?: string;
    accion?: string;
    created_at?: string | null;
  }>;
  users_count?: number;
  created_at?: string | null;
  updated_at?: string | null;
}

/* ── Rol adaptado para la UI ── */
export interface RolePermissionItem {
  id: number;
  name: string;
  module: string;
  action: string;
}

export interface Role extends Record<string, unknown> {
  id: number;
  name: string;
  guardName: string;
  permissionsCount: number;
  usersCount: number;
  permissionIds: number[];
  permissions: RolePermissionItem[];
  createdAt: string | null;
  updatedAt: string | null;
}

/* ── DTOs y Valores de formulario ── */
export interface RoleFormValues {
  name: string;
  guard_name?: "api" | "web";
  permissions?: number[];
}
