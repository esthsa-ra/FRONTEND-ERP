// src/feature/security/roles/hooks/useRoles.ts
import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { useTableState } from "@/shared/hooks/useTableState";

import { roleService } from "../services/role.service";

import { roleKeys } from "./role.keys";

/** Consulta y paginación de roles. Los permisos vienen incluidos directamente desde GET /roles */
export function useRoles() {
  const table = useTableState({ pageSize: 10 });

  const query = useQuery({
    queryKey: roleKeys.list(table.params),
    queryFn: ({ signal }) => roleService.list(table.params, signal),
    placeholderData: keepPreviousData,
  });

  return {
    table,
    items: query.data?.items ?? [],
    total: query.data?.meta.total ?? 0,
    isLoading: query.isPending,
    isFetching: query.isFetching,
    isUpdating: query.isFetching && query.isPlaceholderData,
    error: query.error,
    refetch: query.refetch,
  };
}
