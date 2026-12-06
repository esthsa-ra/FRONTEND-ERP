// src/feature/security/roles/hooks/useRoleOptions.ts
import { useQuery } from "@tanstack/react-query";

import { roleService } from "../services/role.service";

import { roleKeys } from "./role.keys";

/** Lista completa de roles para selectores de asignación o filtrado */
export function useRoleOptions() {
  return useQuery({
    queryKey: roleKeys.options,
    queryFn: async ({ signal }) => {
      const page = await roleService.list({ per_page: 200 }, signal);
      return page.items;
    },
    staleTime: 5 * 60 * 1000,
  });
}
