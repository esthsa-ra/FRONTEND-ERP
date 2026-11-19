//src/app/router/routes/inventory.routes.tsx
//funcion inventoryRoutes: Define las rutas del módulo de Inventario en la aplicación. 
//Cada ruta está protegida por permisos y muestra un marcador de posición indicando que 
//la funcionalidad aún no está disponible.
import type { RouteObject } from "react-router-dom";

import { PERMISSIONS } from "@/feature/auth";
import { ROUTES } from "@/shared/config/routes.constants";

import { guarded } from "../guarded";
import { placeholder } from "../placeholder";

const P = PERMISSIONS;

export const inventoryRoutes: RouteObject[] = [
  { path: ROUTES.inventory.products, element: guarded(P.productos.ver, placeholder("Productos")) },
  { path: ROUTES.inventory.categories, element: guarded(P.categorias.ver, placeholder("Categorías")) },
  { path: ROUTES.inventory.brands, element: guarded(P.marcas.ver, placeholder("Marcas")) },
  { path: ROUTES.inventory.units, element: guarded(P.unidadesMedida.ver, placeholder("Unidades de Medida")) },
  { path: ROUTES.inventory.stock, element: guarded(P.stock.ver, placeholder("Stock General")) },
  { path: ROUTES.inventory.kardex, element: guarded(P.stock.ver, placeholder("Kardex")) },
  { path: ROUTES.inventory.movements, element: guarded(P.movimientos.ver, placeholder("Movimientos de Inventario")) },
  { path: ROUTES.inventory.adjustments, element: guarded(P.movimientos.crear, placeholder("Ajustes de Inventario")) },
  { path: ROUTES.inventory.lots, element: guarded(P.lotes.ver, placeholder("Lotes")) },
  { path: ROUTES.inventory.expiring, element: guarded(P.lotes.ver, placeholder("Productos por Vencer")) },
];
