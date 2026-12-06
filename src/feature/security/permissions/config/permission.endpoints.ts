// src/feature/security/permissions/config/permission.endpoints.ts
/** Endpoints de Permisos según BACKEND-ERP/routes/api.php y Bruno */
export const PERMISSION_ENDPOINTS = {
  list: "/permisos",
  groups: "/permisos/agrupados",
  byId: (id: number) => `/permisos/${id}`,
} as const;
