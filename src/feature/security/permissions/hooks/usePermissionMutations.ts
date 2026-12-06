// src/feature/security/permissions/hooks/usePermissionMutations.ts
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { getErrorMessage } from "@/shared/api/error.handler";
import { notify } from "@/shared/lib/notify";

import { permissionService } from "../services/permission.service";

import { permissionKeys } from "./permission.keys";

export function usePermissionMutations() {
  const queryClient = useQueryClient();

  const refresh = () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: permissionKeys.all }),
      queryClient.invalidateQueries({ queryKey: permissionKeys.groups }),
    ]);

  const create = useMutation({
    mutationFn: permissionService.create,
    onSuccess: () => {
      notify.success("Permiso creado exitosamente");
      return refresh();
    },
    onError: (error) => {
      notify.error(getErrorMessage(error, "No se pudo crear el permiso."));
    },
  });

  const remove = useMutation({
    mutationFn: permissionService.remove,
    onSuccess: () => {
      notify.success("Permiso eliminado exitosamente");
      return refresh();
    },
    onError: (error) => {
      notify.error(getErrorMessage(error, "No se pudo eliminar el permiso."));
    },
  });

  return {
    create,
    remove,
    isPending: create.isPending || remove.isPending,
  };
}
