//src/shared/config/routes.constants.ts
//funcion routes.constants: Define las rutas de la aplicación como una única fuente de verdad. 
//Incluye rutas para diferentes módulos y funcionalidades, y proporciona una función buildPath() 
//para construir rutas dinámicas con parámetros.


/**
 * Única fuente de verdad de los paths.
 * Lo usan: router, sidebar (navigation.config), breadcrumbs y enlaces entre módulos.
 * Los patrones con ":id" se resuelven con buildPath().
 */
export const ROUTES = {
  root: "/",
  login: "/login",
  selectBranch: "/seleccionar-sucursal",
  forbidden: "/403",
  profile: "/perfil",
  preferences: "/preferencias",

  dashboard: {
    overview: "/dashboard",
    indicators: "/dashboard/indicadores",
    dailySales: "/dashboard/ventas-del-dia",
    dailyPurchases: "/dashboard/compras-del-dia",
    inventoryStatus: "/dashboard/estado-inventario",
    alerts: "/dashboard/alertas",
    recentActivity: "/dashboard/actividad-reciente",
  },
  pos: {
    newSale: "/pos/nueva-venta",
    cashOpen: "/pos/apertura-caja",
    cashClose: "/pos/cierre-caja",
    cashMovements: "/pos/movimientos-caja",
  },
  sales: {
    list: "/ventas",
    receipts: "/ventas/comprobantes",
    payments: "/ventas/pagos",
    history: "/ventas/historial",
  },
  purchases: {
    list: "/compras",
    goodsReceipt: "/compras/recepcion",
  },
  inventory: {
    products: "/inventario/productos",
    categories: "/inventario/categorias",
    brands: "/inventario/marcas",
    units: "/inventario/unidades",
    stock: "/inventario/stock",
    kardex: "/inventario/kardex",
    movements: "/inventario/movimientos",
    adjustments: "/inventario/ajustes",
    lots: "/inventario/lotes",
    expiring: "/inventario/por-vencer",
  },
  warehouses: {
    list: "/almacenes",
    transfers: "/almacenes/transferencias",
    reception: "/almacenes/recepcion",
    history: "/almacenes/historial",
  },
  people: {
    persons: "/personas",
    personDetail: "/personas/:id",
    customers: "/clientes",
    suppliers: "/proveedores",
    contacts: "/contactos",
    addresses: "/domicilios",
    files: "/archivos",
  },
  organization: {
    branches: "/organizacion/sucursales",
    branchDetail: "/organizacion/sucursales/:id",
    assignments: "/organizacion/asignaciones",
  },
  reports: {
    sales: "/reportes/ventas",
    purchases: "/reportes/compras",
    inventory: "/reportes/inventario",
    kardex: "/reportes/kardex",
    products: "/reportes/productos",
    customers: "/reportes/clientes",
    suppliers: "/reportes/proveedores",
    transfers: "/reportes/transferencias",
    cash: "/reportes/caja",
    users: "/reportes/usuarios",
  },
  security: {
    users: "/seguridad/usuarios",
    userDetail: "/seguridad/usuarios/:id",
    roles: "/seguridad/roles",
    permissions: "/seguridad/permisos",
    matrix: "/seguridad/matriz",
    sessions: "/seguridad/sesiones",
    audit: "/seguridad/auditoria",
  },
  settings: {
    general: "/configuracion/general",
    commercial: "/configuracion/comercial",
  },
} as const;

/** buildPath(ROUTES.people.personDetail, { id: 5 }) → "/personas/5" */
export function buildPath(pattern: string, params: Record<string, string | number>): string {
  return pattern.replace(/:([A-Za-z]+)/g, (_match, key: string) => {
    const value = params[key];
    if (value === undefined) {
      throw new Error(`Falta el parámetro "${key}" para la ruta ${pattern}`);
    }
    return encodeURIComponent(String(value));
  });
}
