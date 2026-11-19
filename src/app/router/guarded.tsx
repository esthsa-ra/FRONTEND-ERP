//src/app/router/guarded.tsx
//funcion guarded: Componente de orden superior que protege las rutas de la aplicación 
//basándose en los permisos del usuario. Si el usuario no tiene el permiso requerido, 
//se le redirige a una página de acceso denegado o se muestra un marcador de posición.  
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
