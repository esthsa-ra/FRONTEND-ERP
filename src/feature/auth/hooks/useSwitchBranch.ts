//src/feature/auth/hooks/useSwitchBranch.ts
//funcion : Este hook maneja el proceso de cambio de sucursal activa para el usuario autenticado, incluyendo la actualización 
// del contexto del usuario y la limpieza de los datos cacheados de la sucursal anterior.
// Proporciona un mecanismo para cambiar la sucursal activa y notificar al usuario sobre el cambio.
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { notify } from "@/shared/lib/notify";
import { getErrorMessage } from "@/shared/api/error.handler";

import { authService } from "../services/auth.service";
import type { Viewer } from "../types/auth.types";

import { authKeys } from "./auth.keys";

/** Cambia la sucursal activa: el backend la persiste y TODO lo cacheado de la sucursal anterior se descarta. */
export function useSwitchBranch() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (branchId: number) => authService.switchBranch(branchId),
    onSuccess: async () => {
      // 1) contexto nuevo (/me trae la sucursal y permisos actualizados)
      await queryClient.invalidateQueries({ queryKey: authKeys.me });
      // 2) datos de negocio de la sucursal anterior: se reinician y las vistas activas recargan
      await queryClient.resetQueries({ predicate: (q) => q.queryKey[0] !== authKeys.all[0] });

      const name = queryClient.getQueryData<Viewer>(authKeys.me)?.activeBranch?.name;
      notify.success(name ? `Sucursal activa: ${name}` : "Sucursal cambiada", { key: "switch-branch" });
    },
    onError: (error) => notify.error(getErrorMessage(error, "No se pudo cambiar de sucursal.")),
  });

  return {
    switchBranch: mutation.mutate,
    isPending: mutation.isPending,
    pendingBranchId: mutation.isPending ? mutation.variables : undefined,
  };
}
