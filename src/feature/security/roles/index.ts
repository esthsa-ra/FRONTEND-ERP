// src/feature/security/roles/index.ts
export { default as RolesPage } from "./pages/RolesPage";
export { isProtectedRole } from "./config/role.rules";
export { useRoles } from "./hooks/useRoles";
export { useRoleDetail } from "./hooks/useRoleDetail";
export { useRoleOptions } from "./hooks/useRoleOptions";
export { useRoleMutations } from "./hooks/useRoleMutations";
export type { Role, RoleFormValues, RolePermissionItem } from "./types/role.types";
