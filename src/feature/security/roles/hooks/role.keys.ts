// src/feature/security/roles/hooks/role.keys.ts
import type { RequestParams } from "@/shared/api/api.types";

export const roleKeys = {
  all: ["security", "roles"] as const,
  list: (params: RequestParams) => ["security", "roles", "list", params] as const,
  options: ["security", "roles", "options"] as const,
  detail: (id: number) => ["security", "roles", "detail", id] as const,
};
