//src/app/layouts/sidebar/navigation.config.ts
//funcion: Configuración del menú lateral (sidebar) de la aplicación, 
// incluyendo rutas, permisos y estructura de navegación.
import {
  Boxes,
  ChartColumn,
  LayoutDashboard,
  Building2,
  ShieldCheck,
  Store,
  Users,
  Warehouse,
  type LucideIcon,
} from "lucide-react";

import { PERMISSIONS, type KnownPermission } from "@/feature/auth";
import { ROUTES } from "@/shared/config/routes.constants";

export interface NavItem {
  label: string;
  path: string;
  /** Un permiso, o una lista donde basta con uno */
  permission: KnownPermission | readonly KnownPermission[];
  /** Coincidencia exacta (solo para rutas que son prefijo de otras, ej. /dashboard) */
  end?: boolean;
}

export interface NavGroup {
  id: string;
  label: string;
  icon: LucideIcon;
  items: NavItem[];
}

const P = PERMISSIONS;
const R = ROUTES;

/**
 * Fuente única del menú. Cada ítem usa el MISMO permiso que su ruta en app/router/routes/*.routes.tsx.
 *
 * Pendientes de backend (se agregan al llegar su permiso real):
 *  · Punto de Venta → Nueva Venta        · Ventas (todo el grupo)      · Compras (todo el grupo)
 *  · Almacenes → Transferencias/Recepción/Historial
 *  · Personas → Proveedores              · Seguridad → Sesiones
 *  · Configuración → General / Comercial (incluye Tipos de Pago)
 */
export const NAVIGATION: NavGroup[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    items: [
      { label: "Resumen General", path: R.dashboard.overview, permission: P.dashboard.ver, end: true },
      { label: "Indicadores", path: R.dashboard.indicators, permission: P.dashboard.ver },
      { label: "Ventas del Día", path: R.dashboard.dailySales, permission: P.dashboard.ver },
      { label: "Compras del Día", path: R.dashboard.dailyPurchases, permission: P.dashboard.ver },
      { label: "Estado de Inventario", path: R.dashboard.inventoryStatus, permission: P.dashboard.ver },
      { label: "Alertas", path: R.dashboard.alerts, permission: P.dashboard.ver },
      { label: "Actividad Reciente", path: R.dashboard.recentActivity, permission: P.dashboard.ver },
    ],
  },
  {
    id: "pos",
    label: "Punto de Venta",
    icon: Store,
    items: [
      { label: "Apertura de Caja", path: R.pos.cashOpen, permission: P.cajas.abrir },
      { label: "Cierre de Caja", path: R.pos.cashClose, permission: P.cajas.cerrar },
      { label: "Movimientos de Caja", path: R.pos.cashMovements, permission: P.cajas.ver },
    ],
  },
  {
    id: "inventory",
    label: "Inventario",
    icon: Boxes,
    items: [
      { label: "Productos", path: R.inventory.products, permission: P.productos.ver },
      { label: "Categorías", path: R.inventory.categories, permission: P.categorias.ver },
      { label: "Marcas", path: R.inventory.brands, permission: P.marcas.ver },
      { label: "Unidades de Medida", path: R.inventory.units, permission: P.unidadesMedida.ver },
      { label: "Stock General", path: R.inventory.stock, permission: P.stock.ver },
      { label: "Kardex", path: R.inventory.kardex, permission: P.stock.ver },
      { label: "Movimientos de Inventario", path: R.inventory.movements, permission: P.movimientos.ver },
      { label: "Ajustes de Inventario", path: R.inventory.adjustments, permission: P.movimientos.crear },
      { label: "Lotes", path: R.inventory.lots, permission: P.lotes.ver },
      { label: "Productos por Vencer", path: R.inventory.expiring, permission: P.lotes.ver },
    ],
  },
  {
    id: "warehouses",
    label: "Almacenes",
    icon: Warehouse,
    items: [{ label: "Almacenes", path: R.warehouses.list, permission: P.almacen.ver }],
  },
  {
    id: "people",
    label: "Personas",
    icon: Users,
    items: [
      { label: "Personas", path: R.people.persons, permission: P.personas.ver },
      { label: "Clientes", path: R.people.customers, permission: P.clientes.ver },
      { label: "Contactos", path: R.people.contacts, permission: P.contactos.ver },
      { label: "Domicilios", path: R.people.addresses, permission: P.domicilios.ver },
      { label: "Archivos", path: R.people.files, permission: P.archivos.ver },
    ],
  },
  {
    id: "organization",
    label: "Gestión Organizacional",
    icon: Building2,
    items: [
      { label: "Sucursales", path: R.organization.branches, permission: P.sucursales.ver },
      { label: "Asignaciones Usuario-Sucursal", path: R.organization.assignments, permission: P.asignaciones.ver },
    ],
  },
  {
    id: "reports",
    label: "Reportes",
    icon: ChartColumn,
    items: [
      { label: "Reporte de Ventas", path: R.reports.sales, permission: P.reportes.ver },
      { label: "Reporte de Compras", path: R.reports.purchases, permission: P.reportes.ver },
      { label: "Reporte de Inventario", path: R.reports.inventory, permission: P.reportes.ver },
      { label: "Reporte de Kardex", path: R.reports.kardex, permission: P.reportes.ver },
      { label: "Reporte de Productos", path: R.reports.products, permission: P.reportes.ver },
      { label: "Reporte de Clientes", path: R.reports.customers, permission: P.reportes.ver },
      { label: "Reporte de Proveedores", path: R.reports.suppliers, permission: P.reportes.ver },
      { label: "Reporte de Transferencias", path: R.reports.transfers, permission: P.reportes.ver },
      { label: "Reporte de Caja", path: R.reports.cash, permission: P.reportes.ver },
      { label: "Reporte de Usuarios", path: R.reports.users, permission: P.reportes.ver },
    ],
  },
  {
    id: "security",
    label: "Seguridad y Accesos",
    icon: ShieldCheck,
    items: [
      { label: "Usuarios", path: R.security.users, permission: P.usuarios.ver },
      { label: "Roles", path: R.security.roles, permission: P.roles.ver },
      { label: "Permisos", path: R.security.permissions, permission: P.permisos.ver },
      { label: "Matriz Rol-Permiso", path: R.security.matrix, permission: P.permisos.asignar },
      { label: "Auditoría", path: R.security.audit, permission: P.auditoria.ver },
    ],
  },
];

/** ¿Este path corresponde a la ruta activa? (prefijo, para que /personas/5 marque "Personas") */
export function isPathActive(pathname: string, path: string, end = false): boolean {
  if (pathname === path) return true;
  return !end && pathname.startsWith(`${path}/`);
}
