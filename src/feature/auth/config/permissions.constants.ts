//src/feature/auth/config/permissions.constants.ts
//funcion : Este archivo define los permisos conocidos que el backend devuelve en /auth/me → permisos[].
// Estos permisos se utilizan para controlar la visibilidad de los elementos de la interfaz de usuario y la autorización
// en el frontend.
/** Nombres EXACTOS que devuelve el backend en /auth/me → permisos[] */
export const PERMISSIONS = {
  personas: {
    ver: "personas.ver",
    crear: "personas.crear",
    editar: "personas.editar",
    eliminar: "personas.eliminar",
  },
  sucursales: {
    ver: "sucursales.ver",
    crear: "sucursales.crear",
    editar: "sucursales.editar",
    eliminar: "sucursales.eliminar",
  },
  usuarios: {
    ver: "usuarios.ver",
    crear: "usuarios.crear",
    editar: "usuarios.editar",
    eliminar: "usuarios.eliminar",
  },
  roles: {
    ver: "roles.ver",
    crear: "roles.crear",
    editar: "roles.editar",
    eliminar: "roles.eliminar",
  },
  permisos: {
    ver: "permisos.ver",
    asignar: "permisos.asignar",
    crear: "permisos.crear",
    editar: "permisos.editar",
    eliminar: "permisos.eliminar",
  },
  reportes: { ver: "reportes.ver", exportar: "reportes.exportar" },
  archivos: {
    ver: "archivos.ver",
    subir: "archivos.subir",
    eliminar: "archivos.eliminar",
    eliminarPermanente: "archivos.eliminar_permanente",
  },
  auditoria: { ver: "auditoria.ver", exportar: "auditoria.exportar" },
  dashboard: {
    ver: "dashboard.ver",
    exportar: "dashboard.exportar",
    verSucursal: "dashboard.ver_sucursal",
  },
  contactos: {
    ver: "contactos.ver",
    crear: "contactos.crear",
    editar: "contactos.editar",
    eliminar: "contactos.eliminar",
  },
  domicilios: {
    ver: "domicilios.ver",
    crear: "domicilios.crear",
    editar: "domicilios.editar",
    eliminar: "domicilios.eliminar",
  },
  asignaciones: { ver: "asignaciones.ver", asignar: "asignaciones.asignar", quitar: "asignaciones.quitar" },
  categorias: {
    ver: "categorias.ver",
    crear: "categorias.crear",
    editar: "categorias.editar",
    eliminar: "categorias.eliminar",
  },
  marcas: {
    ver: "marcas.ver",
    crear: "marcas.crear",
    editar: "marcas.editar",
    eliminar: "marcas.eliminar",
  },
  unidadesMedida: {
    ver: "unidades-medida.ver",
    crear: "unidades-medida.crear",
    editar: "unidades-medida.editar",
    eliminar: "unidades-medida.eliminar",
  },
  productos: {
    ver: "productos.ver",
    crear: "productos.crear",
    editar: "productos.editar",
    eliminar: "productos.eliminar",
  },
  stock: { ver: "stock.ver" },
  movimientos: { ver: "movimientos.ver", crear: "movimientos.crear", editar: "movimientos.editar" },
  lotes: { ver: "lotes.ver" },
  almacen: {
    ver: "almacen.ver",
    crear: "almacen.crear",
    editar: "almacen.editar",
    eliminar: "almacen.eliminar",
  },
  clientes: { ver: "clientes.ver", crear: "clientes.crear" },
  cajas: {
    ver: "cajas.ver",
    abrir: "cajas.abrir",
    cambiar: "cajas.cambiar",
    cerrar: "cajas.cerrar",
    crear: "cajas.crear",
    editar: "cajas.editar",
    eliminar: "cajas.eliminar",
    verTodas: "cajas.ver_todas",
  },
} as const;

type Values<T> = T extends string ? T : { [K in keyof T]: Values<T[K]> }[keyof T];

export type KnownPermission = Values<typeof PERMISSIONS>;
