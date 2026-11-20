//src/feature/auth/hooks/useBranchOptions.ts
//funcion : Este hook proporciona opciones de sucursales disponibles para el usuario actual, filtradas según los permisos y la sucursal activa.
// Se utiliza para manejar la selección de sucursales en la interfaz de usuario, asegurando que solo se muestren las sucursales a las que el usuario tiene acceso.
import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";

import { authService } from "../services/auth.service";

import { authKeys } from "./auth.keys";
import { useViewer } from "./useViewer";

/**
 * Sucursales entre las que el usuario puede operar (/sucursales/selector).
 * Vive en auth (no en organization) porque es contexto de sesión y todos los módulos pueden importar auth.
 */
export function useBranchOptions({ enabled = true }: { enabled?: boolean } = {}) {
  const { branchIds, activeBranch } = useViewer();

  const query = useQuery({
    queryKey: authKeys.branchOptions,
    queryFn: ({ signal }) => authService.getBranchOptions(signal),
    enabled,
    staleTime: 5 * 60 * 1000,
  });

  // business_ids es la lista autoritativa de /me: filtra por si el selector devuelve de más
  const options = useMemo(
    () => (query.data ?? []).filter((o) => o.active && (branchIds.length === 0 || branchIds.includes(o.id))),
    [query.data, branchIds],
  );

  return {
    options,
    activeBranchId: activeBranch?.id ?? null,
    isLoading: query.isPending && enabled,
    error: query.error,
    refetch: query.refetch,
  };
}
