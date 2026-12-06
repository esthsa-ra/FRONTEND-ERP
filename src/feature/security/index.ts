// src/feature/security/index.ts
/**
 * API pública de la feature security.
 * Los consumidores externos (rutas, layouts, otros módulos) no deben importar rutas internas.
 */

// Permisos
export {
  PermissionsPage,
  usePermissionGroups,
  usePermissionList,
  usePermissionMutations,
  humanizeModule,
} from "./permissions";
export type {
  Permission,
  PermissionGroup,
  PermissionFilters,
  PermissionFormValues,
} from "./permissions";

// Roles
export {
  RolesPage,
  isProtectedRole,
  useRoles,
  useRoleDetail,
  useRoleOptions,
  useRoleMutations,
} from "./roles";
export type { Role, RoleFormValues, RolePermissionItem } from "./roles";

// Matriz
export { MatrixPage } from "./matrix";
export type { MatrixChange, MatrixSummary } from "./matrix";
