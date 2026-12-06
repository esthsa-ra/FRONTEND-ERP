// src/feature/security/permissions/hooks/permission.keys.ts
import type { RequestParams } from "@/shared/api/api.types";

export const permissionKeys = {
  all: ["security", "permissions"] as const,
  list: (params: RequestParams) => ["security", "permissions", "list", params] as const,
  groups: ["security", "permissions", "groups"] as const,
  detail: (id: number) => ["security", "permissions", "detail", id] as const,
};
