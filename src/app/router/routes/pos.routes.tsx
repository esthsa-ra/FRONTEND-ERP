import type { RouteObject } from "react-router-dom";

import { PERMISSIONS } from "@/feature/auth";
import { ROUTES } from "@/shared/config/routes.constants";

import { guarded } from "../guarded";
import { placeholder } from "../placeholder";

// Pendiente de backend (no existe permiso ventas.*): pos/newSale y sales/*.
// Se registran cuando el backend los exponga.
export const posRoutes: RouteObject[] = [
  { path: ROUTES.pos.cashOpen, element: guarded(PERMISSIONS.cajas.abrir, placeholder("Apertura de Caja")) },
  { path: ROUTES.pos.cashClose, element: guarded(PERMISSIONS.cajas.cerrar, placeholder("Cierre de Caja")) },
  { path: ROUTES.pos.cashMovements, element: guarded(PERMISSIONS.cajas.ver, placeholder("Movimientos de Caja")) },
];
