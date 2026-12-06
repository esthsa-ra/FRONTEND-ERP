// src/feature/security/roles/hooks/useRoleMutations.ts
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { authKeys } from "@/feature/auth";
import { getErrorMessage } from "@/shared/api/error.handler";
import { notify } from "@/shared/lib/notify";

import { roleService } from "../services/role.service";
import type { Role, RoleFormValues } from "../types/role.types";

import { roleKeys } from "./role.keys";

export function useRoleMutations() {
  const queryClient = useQueryClient();

  const refreshRoles = () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: roleKeys.all }),
      queryClient.invalidateQueries({ queryKey: roleKeys.options }),
    ]);

  const create = useMutation({
    mutationFn: (values: RoleFormValues) => roleService.create(values),
    onSuccess: () => {
      notify.success("Rol creado exitosamente");
      return refreshRoles();
    },
    onError: (error) => {
      notify.error(getErrorMessage(error, "No se pudo crear el rol."));
    },
  });

  const update = useMutation({
    mutationFn: ({ id, values }: { id: number; values: RoleFormValues }) =>
      roleService.update(id, values),
    onSuccess: (_, vars) => {
      notify.success("Rol actualizado exitosamente");
      return Promise.all([
        refreshRoles(),
        queryClient.invalidateQueries({ queryKey: roleKeys.detail(vars.id) }),
        queryClient.invalidateQueries({ queryKey: authKeys.me }),
      ]);
    },
    onError: (error) => {
      notify.error(getErrorMessage(error, "No se pudo actualizar el rol."));
    },
  });

  const remove = useMutation({
    mutationFn: (id: number) => roleService.remove(id),
    onSuccess: () => {
      notify.success("Rol eliminado exitosamente");
      return refreshRoles();
    },
    onError: (error) => {
      notify.error(getErrorMessage(error, "No se pudo eliminar el rol."));
    },
  });

  const copy = useMutation({
    mutationFn: async ({ sourceRole, newName }: { sourceRole: Role; newName: string }) => {
      return roleService.create({
        name: newName,
        guard_name: (sourceRole.guardName as "api" | "web") || "api",
        permissions: sourceRole.permissionIds,
      });
    },
    onSuccess: () => {
      notify.success("Rol duplicado exitosamente");
      return refreshRoles();
    },
    onError: (error) => {
      notify.error(getErrorMessage(error, "No se pudo duplicar el rol."));
    },
  });

  const syncPermissions = useMutation({
    mutationFn: ({ id, permissionIds }: { id: number; permissionIds: number[] }) =>
      roleService.syncPermissions(id, permissionIds),
    onSuccess: async (_, vars) => {
      notify.success("Permisos del rol sincronizados exitosamente");
      return Promise.all([
        refreshRoles(),
        queryClient.invalidateQueries({ queryKey: roleKeys.detail(vars.id) }),
        queryClient.invalidateQueries({ queryKey: authKeys.me }),
      ]);
    },
    onError: (error) => {
      notify.error(getErrorMessage(error, "No se pudieron actualizar los permisos del rol."));
    },
  });

  return {
    create,
    update,
    remove,
    copy,
    syncPermissions,
    isPending:
      create.isPending ||
      update.isPending ||
      remove.isPending ||
      copy.isPending ||
      syncPermissions.isPending,
  };
}
