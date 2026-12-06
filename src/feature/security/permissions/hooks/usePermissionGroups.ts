// src/feature/security/permissions/hooks/usePermissionGroups.ts
import { useQuery } from "@tanstack/react-query";

import { permissionService } from "../services/permission.service";

import { permissionKeys } from "./permission.keys";

/** Catálogo de permisos agrupado por módulo. Consumido por filtros, formularios de roles y matriz. */
export function usePermissionGroups() {
  return useQuery({
    queryKey: permissionKeys.groups,
    queryFn: ({ signal }) => permissionService.groups(signal),
    staleTime: 10 * 60 * 1000,
  });
}
