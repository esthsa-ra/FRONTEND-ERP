import type { RouteObject } from "react-router-dom";

import { PERMISSIONS } from "@/feature/auth";
import { ROUTES } from "@/shared/config/routes.constants";

import { guarded } from "../guarded";
import { placeholder } from "../placeholder";

export const organizationRoutes: RouteObject[] = [
  { path: ROUTES.organization.branches, element: guarded(PERMISSIONS.sucursales.ver, placeholder("Sucursales")) },
  { path: ROUTES.organization.branchDetail, element: guarded(PERMISSIONS.sucursales.ver, placeholder("Detalle de Sucursal")) },
  { path: ROUTES.organization.assignments, element: guarded(PERMISSIONS.asignaciones.ver, placeholder("Asignaciones Usuario-Sucursal")) },
];
