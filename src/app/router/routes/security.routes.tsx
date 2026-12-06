// src/app/router/routes/security.routes.tsx
import { lazy } from "react";
import type { RouteObject } from "react-router-dom";

import { PERMISSIONS } from "@/feature/auth";
import { ROUTES } from "@/shared/config/routes.constants";

import { guarded } from "../guarded";
import { placeholder } from "../placeholder";

const RolesPage = lazy(() => import("@/feature/security/roles/pages/RolesPage"));
const PermissionsPage = lazy(() => import("@/feature/security/permissions/pages/PermissionsPage"));
const MatrixPage = lazy(() => import("@/feature/security/matrix/pages/MatrixPage"));

const P = PERMISSIONS;

export const securityRoutes: RouteObject[] = [
  { path: ROUTES.security.users, element: guarded(P.usuarios.ver, placeholder("Usuarios")) },
  { path: ROUTES.security.userDetail, element: guarded(P.usuarios.ver, placeholder("Detalle de Usuario")) },
  { path: ROUTES.security.roles, element: guarded(P.roles.ver, <RolesPage />) },
  { path: ROUTES.security.permissions, element: guarded(P.permisos.ver, <PermissionsPage />) },
  { path: ROUTES.security.matrix, element: guarded(P.permisos.asignar, <MatrixPage />) },
  { path: ROUTES.security.audit, element: guarded(P.auditoria.ver, placeholder("Auditoría")) },
];
