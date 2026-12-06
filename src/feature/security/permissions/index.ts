// src/feature/security/permissions/index.ts
export { default as PermissionsPage } from "./pages/PermissionsPage";
export { usePermissionGroups } from "./hooks/usePermissionGroups";
export { usePermissionList } from "./hooks/usePermissionList";
export { usePermissionMutations } from "./hooks/usePermissionMutations";
export { humanizeModule } from "./adapters/permission.adapter";
export type {
  Permission,
  PermissionGroup,
  PermissionFilters,
} from "./types/permission.types";
export type { PermissionFormValues } from "./schemas/permission.schema";
