// src/feature/security/roles/adapters/role.adapter.ts
import type { RequestParams } from "@/shared/api/api.types";

import type { RoleFormValues } from "../types/role.types";
import type { ApiRole, Role, RolePermissionItem } from "../types/role.types";

export function adaptRole(dto: ApiRole): Role {
  const rawPerms = Array.isArray(dto.permissions) ? dto.permissions : [];

  const permissions: RolePermissionItem[] = rawPerms.map((p) => {
    const parts = (p.name || "").split(".");
    return {
      id: p.id,
      name: p.name,
      module: p.modulo || parts[0] || "general",
      action: p.accion || parts[1] || p.name,
    };
  });

  const permissionIds = permissions.map((p) => p.id);

  return {
    id: dto.id,
    name: dto.name,
    guardName: dto.guard_name || "api",
    permissionsCount: permissions.length,
    usersCount: dto.users_count ?? 0,
    permissionIds,
    permissions,
    createdAt: dto.created_at ?? null,
    updatedAt: dto.updated_at ?? null,
  };
}

export function buildRoleParams(params: RequestParams): RequestParams {
  const { search, ...rest } = params;
  return {
    ...rest,
    ...(search ? { busqueda: search } : {}),
  };
}

export function buildRolePayload(values: RoleFormValues) {
  return {
    name: values.name,
    guard_name: values.guard_name ?? "api",
    ...(values.permissions ? { permissions: values.permissions } : {}),
  };
}

export function buildSyncPermissionsPayload(permissionIds: number[]) {
  return {
    permissions: permissionIds,
  };
}

export function buildDesyncPermissionsPayload(permissionIds: number[]) {
  return {
    permissions: permissionIds,
  };
}
