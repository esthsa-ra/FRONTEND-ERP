//src/app/router/routes/pos.routes.tsx
//funcion posRoutes: Define las rutas del módulo de Punto de Venta en la aplicación. 
//Cada ruta está protegida por permisos y muestra un marcador de posición indicando que 
//la funcionalidad aún no está disponible.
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
