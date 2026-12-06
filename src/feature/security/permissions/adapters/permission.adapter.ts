// src/feature/security/permissions/adapters/permission.adapter.ts
import type { RequestParams } from "@/shared/api/api.types";

import type { PermissionFormValues } from "../schemas/permission.schema";
import type { ApiPermission, Permission, PermissionGroup } from "../types/permission.types";

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

/** "roles.ver" → { module: "roles", action: "ver" } */
function splitName(name: string): { module: string; action: string } {
  const index = name.indexOf(".");
  return index === -1
    ? { module: "general", action: name }
    : { module: name.slice(0, index), action: name.slice(index + 1) };
}

/** "unidades-medida" → "Unidades medida" */
export const humanizeModule = (module: string): string => {
  const text = module.replace(/[-_]/g, " ");
  return text.charAt(0).toUpperCase() + text.slice(1);
};

export function adaptPermission(dto: ApiPermission): Permission {
  const { module, action } = splitName(dto.name);
  return {
    id: dto.id,
    name: dto.name,
    module: dto.modulo?.trim() || module,
    action: dto.accion?.trim() || action,
    guardName: dto.guard_name ?? "api",
    createdAt: dto.created_at ?? null,
  };
}

/**
 * /permisos/agrupados:
 * Devuelve un diccionario { [modulo: string]: Array<{ id, name, accion }> }
 * También soporta formato de array [{ modulo, permisos }].
 */
export function adaptPermissionGroups(raw: unknown): PermissionGroup[] {
  const groups = new Map<string, Permission[]>();

  const push = (module: string, items: unknown) => {
    if (!Array.isArray(items)) return;
    const list = items
      .filter(isRecord)
      .map((p) => adaptPermission(p as unknown as ApiPermission));
    groups.set(module, [...(groups.get(module) ?? []), ...list]);
  };

  if (Array.isArray(raw)) {
    for (const item of raw) {
      if (!isRecord(item)) continue;
      const name = item.grupo ?? item.modulo ?? item.nombre ?? item.name;
      if (Array.isArray(item.permisos) && typeof name === "string") {
        push(name, item.permisos);
      } else {
        const p = adaptPermission(item as unknown as ApiPermission);
        groups.set(p.module, [...(groups.get(p.module) ?? []), p]);
      }
    }
  } else if (isRecord(raw)) {
    for (const [module, items] of Object.entries(raw)) {
      push(module, items);
    }
  }

  return [...groups.entries()]
    .map(([module, permissions]) => ({
      module,
      label: humanizeModule(module),
      permissions: permissions.sort((a, b) => a.action.localeCompare(b.action)),
    }))
    .sort((a, b) => a.label.localeCompare(b.label));
}

/**
 * Parámetros que acepta el backend en GET /permisos:
 * - busqueda (mapeado desde search)
 * - modulo (mapeado desde module)
 * - guard_name
 * - page, per_page
 */
export function buildPermissionParams(params: RequestParams): RequestParams {
  const { module, search, ...rest } = params;
  return {
    ...rest,
    ...(module ? { modulo: module } : {}),
    ...(search ? { busqueda: search } : {}),
  };
}

export function buildPermissionPayload(values: PermissionFormValues) {
  return {
    name: values.name,
    guard_name: values.guard_name ?? "api",
  };
}
