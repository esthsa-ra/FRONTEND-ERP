//src/app/router/guards/PermissionGuard.tsx
//funcion: Protege una ruta por permiso. Sin permiso → /403. 
// Sin children funciona como layout (<Outlet />).
import type { ReactNode } from "react";
import { Navigate, Outlet } from "react-router-dom";

import { useViewer, type KnownPermission } from "@/feature/auth";
import { ROUTES } from "@/shared/config/routes.constants";

interface PermissionGuardProps {
  /** Un permiso exacto */
  permission?: KnownPermission;
  /** Basta con uno de la lista */
  anyOf?: readonly KnownPermission[];
  children?: ReactNode;
}

/** Protege una ruta por permiso. Sin permiso → /403. Sin children funciona como layout (<Outlet />). */
export function PermissionGuard({ permission, anyOf, children }: PermissionGuardProps) {
  const { has, hasAny } = useViewer();

  const allowed = permission ? has(permission) : anyOf ? hasAny(anyOf) : false;
  if (!allowed) return <Navigate to={ROUTES.forbidden} replace />;

  return <>{children ?? <Outlet />}</>;
}
