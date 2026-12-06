// src/feature/security/roles/hooks/useRoleDetail.ts
import { useQuery } from "@tanstack/react-query";

import { roleService } from "../services/role.service";

import { roleKeys } from "./role.keys";

export function useRoleDetail(id: number | undefined) {
  return useQuery({
    queryKey: roleKeys.detail(id ?? 0),
    queryFn: ({ signal }) => roleService.getById(id as number, signal),
    enabled: typeof id === "number" && id > 0,
  });
}
