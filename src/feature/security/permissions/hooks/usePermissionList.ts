// src/feature/security/permissions/hooks/usePermissionList.ts
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useMemo } from "react";

import { useTableState } from "@/shared/hooks/useTableState";

import { buildPermissionFilterFields } from "../config/permission-filters.config";
import { permissionService } from "../services/permission.service";
import type { PermissionFilters } from "../types/permission.types";

import { permissionKeys } from "./permission.keys";
import { usePermissionGroups } from "./usePermissionGroups";

export function usePermissionList() {
  const table = useTableState<PermissionFilters>({ filters: { module: undefined } });
  const listParams = useMemo(() => {
    const params = { ...table.params };
    delete params.page;
    delete params.per_page;
    delete params.sort_by;
    delete params.sort_order;
    return params;
  }, [table.params]);

  const query = useQuery({
    queryKey: permissionKeys.list(listParams),
    queryFn: ({ signal }) => permissionService.list(listParams, signal),
    placeholderData: keepPreviousData,
  });

  const groups = usePermissionGroups();
  const filterFields = useMemo(
    () =>
      buildPermissionFilterFields(
        (groups.data ?? []).map((g) => ({ label: g.label, value: g.module })),
      ),
    [groups.data],
  );

  return {
    table,
    filterFields,
    groups: groups.data ?? [],
    items: query.data?.items ?? [],
    total: query.data?.meta.total ?? 0,
    isLoading: query.isPending,
    isFetching: query.isFetching,
    isUpdating: query.isFetching && query.isPlaceholderData,
    error: query.error,
    refetch: query.refetch,
  };
}
