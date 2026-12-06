// src/feature/security/roles/config/role.endpoints.ts
/** Endpoints de Roles según BACKEND-ERP/routes/api.php y Bruno */
export const ROLE_ENDPOINTS = {
  list: "/roles",
  byId: (id: number) => `/roles/${id}`,
  syncPermissions: (id: number) => `/roles/${id}/sync-permissions`,
  desyncPermissions: (id: number) => `/roles/${id}/desync-permissions`,
} as const;
