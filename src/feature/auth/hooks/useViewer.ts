//src/feature/auth/hooks/useViewer.ts
//funcion : Este hook proporciona un punto de entrada único para acceder a la información del usuario autenticado, 
// incluyendo sus datos, sucursal activa, roles y permisos. Facilita la gestión de la autenticación y autorización 
// en la aplicación frontend.
import { useCallback, useMemo } from "react";

import type { KnownPermission } from "../config/permissions.constants";
import { useAuthStore } from "../store/auth.store";
import { evaluateAccess } from "../utils/access.utils";

import { useViewerQuery } from "./useViewerQuery";

const NO_PERMISSIONS: ReadonlySet<string> = new Set();

/** Punto de entrada único a "quién es el usuario": datos, sucursal, roles y permisos. */
export function useViewer() {
  const token = useAuthStore((s) => s.token);
  const query = useViewerQuery();

  const viewer = token ? (query.data ?? null) : null;

  const permissionSet = useMemo<ReadonlySet<string>>(
    () => (viewer ? new Set(viewer.permissions) : NO_PERMISSIONS),
    [viewer],
  );

  const has = useCallback((p: KnownPermission) => permissionSet.has(p), [permissionSet]);
  const hasAny = useCallback((ps: readonly KnownPermission[]) => ps.some((p) => permissionSet.has(p)), [permissionSet]);
  const hasAll = useCallback((ps: readonly KnownPermission[]) => ps.every((p) => permissionSet.has(p)), [permissionSet]);

  return {
    token,
    viewer,
    isAuthenticated: viewer !== null,
    isLoading: Boolean(token) && query.isPending,
    error: token ? query.error : null,
    refetch: query.refetch,
    access: viewer ? evaluateAccess(viewer) : null,
    activeBranch: viewer?.activeBranch ?? null,
    branchIds: viewer?.branchIds ?? [],
    roles: viewer?.roles ?? [],
    has,
    hasAny,
    hasAll,
  };
}
