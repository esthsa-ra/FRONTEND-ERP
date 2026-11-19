//src/app/router/routes/reports.routes.tsx
//funcion reportsRoutes: Define las rutas del módulo de Reportes en la aplicación. 
//Cada ruta está protegida por permisos y muestra un marcador de posición indicando que 
//la funcionalidad aún no está disponible.
import type { RouteObject } from "react-router-dom";

import { PERMISSIONS } from "@/feature/auth";
import { ROUTES } from "@/shared/config/routes.constants";

import { guarded } from "../guarded";
import { placeholder } from "../placeholder";

const P = PERMISSIONS;

// Pendiente de backend: security.sessions (sin permiso ni endpoint conciliado).
export const securityRoutes: RouteObject[] = [
  { path: ROUTES.security.users, element: guarded(P.usuarios.ver, placeholder("Usuarios")) },
  { path: ROUTES.security.userDetail, element: guarded(P.usuarios.ver, placeholder("Detalle de Usuario")) },
  { path: ROUTES.security.roles, element: guarded(P.roles.ver, placeholder("Roles")) },
  { path: ROUTES.security.permissions, element: guarded(P.permisos.ver, placeholder("Permisos")) },
  { path: ROUTES.security.matrix, element: guarded(P.permisos.asignar, placeholder("Matriz Rol-Permiso")) },
  { path: ROUTES.security.audit, element: guarded(P.auditoria.ver, placeholder("Auditoría")) },
];
