//src/feature/auth/components/PermissionGate.tsx
//funcion : Este componente controla la visibilidad de los elementos de la interfaz de usuario según los permisos del usuario.
// Permite mostrar u ocultar contenido basado en permisos específicos, proporcionando una capa de control de acceso 
// en el frontend.
import type { ReactNode } from "react";

import type { KnownPermission } from "../config/permissions.constants";
import { useViewer } from "../hooks/useViewer";

interface PermissionGateProps {
  permission?: KnownPermission;
  anyOf?: readonly KnownPermission[];
  allOf?: readonly KnownPermission[];
  fallback?: ReactNode;
  children: ReactNode;
}

/**
 * Oculta o reemplaza UI según permisos. Si pasas varias condiciones, todas deben cumplirse.
 * OJO: solo controla la interfaz; la autoridad real es el backend.
 */
export function PermissionGate({ permission, anyOf, allOf, fallback = null, children }: PermissionGateProps) {
  const { has, hasAny, hasAll } = useViewer();

  const allowed =
    (permission ? has(permission) : true) &&
    (anyOf ? hasAny(anyOf) : true) &&
    (allOf ? hasAll(allOf) : true);

  return <>{allowed ? children : fallback}</>;
}
