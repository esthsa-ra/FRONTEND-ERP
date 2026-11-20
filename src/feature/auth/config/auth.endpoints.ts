//src/feature/auth/config/auth.endpoints.ts
//funcion : Este archivo define las rutas de los endpoints de autenticación utilizados en la aplicación, 
// incluyendo inicio de sesión, cierre de sesión y gestión de sucursales.

/**
 * ⚠ SUPUESTOS: aún no tengo la lista real de rutas de /auth.
 * Corrígelas SOLO aquí; nada más del proyecto las repite.
 */
export const AUTH_ENDPOINTS = {
  login: "/auth/login", // POST
  me: "/auth/me", // GET
  logout: "/auth/logout", // POST
  switchBranch: "/auth/switch-branch", // POST { sucursal_id }  ← supuesto
  branchOptions: "/sucursales/selector", // GET
} as const;
