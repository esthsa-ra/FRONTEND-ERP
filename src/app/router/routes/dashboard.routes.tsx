//src/app/router/routes/dashboard.routes.tsx
//funcion dashboardRoutes: Define las rutas del módulo de Dashboard en la aplicación. 
//Cada ruta está protegida por permisos y muestra un marcador de posición indicando que 
//la funcionalidad aún no está disponible.

import type { RouteObject } from "react-router-dom";

import { PERMISSIONS } from "@/feature/auth";
import { ROUTES } from "@/shared/config/routes.constants";

import { guarded } from "../guarded";
import { placeholder } from "../placeholder";

const view = PERMISSIONS.dashboard.ver;

export const dashboardRoutes: RouteObject[] = [
  { path: ROUTES.dashboard.overview, element: guarded(view, placeholder("Resumen General")) },
  { path: ROUTES.dashboard.indicators, element: guarded(view, placeholder("Indicadores")) },
  { path: ROUTES.dashboard.dailySales, element: guarded(view, placeholder("Ventas del Día")) },
  { path: ROUTES.dashboard.dailyPurchases, element: guarded(view, placeholder("Compras del Día")) },
  { path: ROUTES.dashboard.inventoryStatus, element: guarded(view, placeholder("Estado de Inventario")) },
  { path: ROUTES.dashboard.alerts, element: guarded(view, placeholder("Alertas")) },
  { path: ROUTES.dashboard.recentActivity, element: guarded(view, placeholder("Actividad Reciente")) },
];
