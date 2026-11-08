import type { ReactNode } from "react";

import type { KnownPermission } from "@/feature/auth";

import { PermissionGuard } from "./guards/PermissionGuard";

/**
 * guarded(PERMISSIONS.roles.ver, <RolesPage />)            → exige ese permiso
 * guarded([PERMISSIONS.cajas.ver, PERMISSIONS.cajas.abrir], …) → basta con uno
 * Una ruta sin permiso real en el backend NO se registra (ver comentarios en *.routes.tsx).
 */
export function guarded(permission: KnownPermission | readonly KnownPermission[], element: ReactNode): ReactNode {
  return Array.isArray(permission) ? (
    <PermissionGuard anyOf={permission as readonly KnownPermission[]}>{element}</PermissionGuard>
  ) : (
    <PermissionGuard permission={permission as KnownPermission}>{element}</PermissionGuard>
  );
}
