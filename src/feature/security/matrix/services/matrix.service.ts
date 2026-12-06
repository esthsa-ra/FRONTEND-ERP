// src/feature/security/matrix/services/matrix.service.ts
import { httpService } from "@/shared/api/http.service";

export const matrixService = {
  /**
   * Sincroniza los permisos de un rol específico.
   * Contrato validado en backend: POST /roles/{id}/sync-permissions con { permissions: number[] }
   */
  syncRolePermissions: (roleId: number, permissionIds: number[]) =>
    httpService.post<unknown>(`/roles/${roleId}/sync-permissions`, {
      permissions: permissionIds,
    }),

  /**
   * Sincroniza en paralelo todos los roles que hayan sufrido modificaciones
   */
  saveBulkMatrixChanges: async (
    updates: Array<{ roleId: number; permissionIds: number[] }>,
  ) => {
    return Promise.all(
      updates.map(({ roleId, permissionIds }) =>
        matrixService.syncRolePermissions(roleId, permissionIds),
      ),
    );
  },
};
