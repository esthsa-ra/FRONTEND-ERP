//src/app/router/routes/reports.routes.tsx
//funcion reportsRoutes: Define las rutas del módulo de Reportes en la aplicación. 
//Cada ruta está protegida por permisos y muestra un marcador de posición indicando que 
//la funcionalidad aún no está disponible.
import type { RouteObject } from "react-router-dom";

import { PERMISSIONS } from "@/feature/auth";
import { ROUTES } from "@/shared/config/routes.constants";

import { guarded } from "../guarded";
import { placeholder } from "../placeholder";

const view = PERMISSIONS.reportes.ver;

export const reportsRoutes: RouteObject[] = [
  { path: ROUTES.reports.sales, element: guarded(view, placeholder("Reporte de Ventas")) },
  { path: ROUTES.reports.purchases, element: guarded(view, placeholder("Reporte de Compras")) },
  { path: ROUTES.reports.inventory, element: guarded(view, placeholder("Reporte de Inventario")) },
  { path: ROUTES.reports.kardex, element: guarded(view, placeholder("Reporte de Kardex")) },
  { path: ROUTES.reports.products, element: guarded(view, placeholder("Reporte de Productos")) },
  { path: ROUTES.reports.customers, element: guarded(view, placeholder("Reporte de Clientes")) },
  { path: ROUTES.reports.suppliers, element: guarded(view, placeholder("Reporte de Proveedores")) },
  { path: ROUTES.reports.transfers, element: guarded(view, placeholder("Reporte de Transferencias")) },
  { path: ROUTES.reports.cash, element: guarded(view, placeholder("Reporte de Caja")) },
  { path: ROUTES.reports.users, element: guarded(view, placeholder("Reporte de Usuarios")) },
];
