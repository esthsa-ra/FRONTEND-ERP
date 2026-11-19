//src/shared/hooks/useTableState.ts
//funcion useTableState: Proporciona un hook personalizado para manejar el estado de una tabla 
//en la aplicación. Permite gestionar la búsqueda, paginación, ordenamiento y filtros de la 
//tabla, sincronizando estos estados con la URL. Facilita la integración de tablas en componentes 
//de interfaz de usuario y mejora la experiencia del usuario al mantener el estado de la tabla 
//entre navegaciones.
import { useCallback, useEffect, useMemo, useState } from "react";

import type { RequestParams } from "@/shared/api/api.types";

import { useUrlState, type UrlState, type UrlValue } from "./useUrlState";

export type SortOrder = "asc" | "desc";

/*Su objetivo es centralizar el comportamiento de las tablas:
Búsqueda.
Paginación.
Ordenamiento.
Filtros.
Sincronización con la URL.
Debounce de búsqueda.
 */

interface UseTableStateOptions<F extends UrlState> {
  /** Filtros propios de la tabla. Defaults en undefined o "" para poder limpiarlos */
  filters?: F;
  pageSize?: number;
  searchDebounceMs?: number;
}

/**
 * Búsqueda + orden + paginación + filtros de una tabla, guardados en la URL.
 * `params` usa nombres neutros (page, per_page, search, sort_by, sort_order, ...filtros).
 * Si un endpoint usa otros nombres, el adapter de la feature los traduce.
 */
export function useTableState<F extends UrlState = Record<never, never>>(
  options: UseTableStateOptions<F> = {},
) {
  const { filters: filterDefaults = {} as F, pageSize = 10, searchDebounceMs = 400 } = options;

  const [defaults] = useState(() => ({
    page: 1,
    pageSize,
    search: "",
    sortBy: undefined as string | undefined,
    sortOrder: undefined as string | undefined,
    ...filterDefaults,
  }));

  const [state, setState] = useUrlState(defaults);
  const { page, pageSize: size, search, sortBy, sortOrder, ...rest } = state;
  const filters = rest as unknown as F;

  // El input escribe en un borrador local y se confirma tras una pausa
  const [searchDraft, setSearchDraft] = useState<string | null>(null);

  useEffect(() => {
    if (searchDraft === null || searchDraft === search) return;
    const timer = window.setTimeout(() => {
      setState({ search: searchDraft, page: 1 } as Partial<typeof defaults>);
    }, searchDebounceMs);
    return () => window.clearTimeout(timer);
  }, [searchDraft, search, searchDebounceMs, setState]);

  const searchValue = searchDraft ?? search;

  const setPage = useCallback(
    (next: number) => setState({ page: next } as Partial<typeof defaults>),
    [setState],
  );

  const setPageSize = useCallback(
    (next: number) => setState({ pageSize: next, page: 1 } as Partial<typeof defaults>),
    [setState],
  );

  const setSort = useCallback(
    (field?: string, order?: SortOrder) =>
      setState({ sortBy: field, sortOrder: order, page: 1 } as Partial<typeof defaults>),
    [setState],
  );

  const setFilters = useCallback(
    (patch: Partial<F>) => setState({ ...patch, page: 1 } as unknown as Partial<typeof defaults>),
    [setState],
  );

  const resetFilters = useCallback(() => {
    const reset: Record<string, UrlValue> = { page: 1, search: "" };
    for (const key of Object.keys(filterDefaults)) reset[key] = filterDefaults[key];
    setSearchDraft(null);
    setState(reset as Partial<typeof defaults>);
  }, [filterDefaults, setState]);

  const activeFiltersCount = useMemo(
    () =>
      Object.entries(filters).filter(
        ([key, value]) => value !== undefined && value !== "" && value !== filterDefaults[key],
      ).length,
    [filters, filterDefaults],
  );

  const params = useMemo<RequestParams>(
    () => ({
      page,
      per_page: size,
      search: search || undefined,
      sort_by: sortBy,
      sort_order: sortOrder,
      ...filters,
    }),
    [page, size, search, sortBy, sortOrder, filters],
  );

  return {
    page,
    pageSize: size,
    search: searchValue,
    sort: sortBy && sortOrder ? { field: sortBy, order: sortOrder as SortOrder } : null,
    filters,
    activeFiltersCount,
    params,
    setSearch: setSearchDraft,
    setPage,
    setPageSize,
    setSort,
    setFilters,
    resetFilters,
  };
}
