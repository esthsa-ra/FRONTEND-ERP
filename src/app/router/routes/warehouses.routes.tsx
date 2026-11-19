//src/app/router/routes/reports.routes.tsx
//funcion reportsRoutes: Define las rutas del módulo de Reportes en la aplicación. 
//Cada ruta está protegida por permisos y muestra un marcador de posición indicando que 
//la funcionalidad aún no está disponible.
import type { RouteObject } from "react-router-dom";

import { PERMISSIONS } from "@/feature/auth";
import { ROUTES } from "@/shared/config/routes.constants";

import { guarded } from "../guarded";
import { placeholder } from "../placeholder";

// Pendiente de backend (sin permisos de transferencias): transfers, reception, history.
export const warehousesRoutes: RouteObject[] = [
  { path: ROUTES.warehouses.list, element: guarded(PERMISSIONS.almacen.ver, placeholder("Almacenes")) },
];
