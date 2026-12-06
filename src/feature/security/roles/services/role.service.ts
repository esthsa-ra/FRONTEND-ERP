// src/feature/security/roles/services/role.service.ts
import type { PaginatedResponse, RequestParams } from "@/shared/api/api.types";
import { httpService } from "@/shared/api/http.service";

import {
  adaptRole,
  buildDesyncPermissionsPayload,
  buildRoleParams,
  buildRolePayload,
  buildSyncPermissionsPayload,
} from "../adapters/role.adapter";
import { ROLE_ENDPOINTS as EP } from "../config/role.endpoints";
import type { RoleFormValues } from "../types/role.types";
import type { ApiRole, Role } from "../types/role.types";

export const roleService = {
  async list(params: RequestParams, signal?: AbortSignal): Promise<PaginatedResponse<Role>> {
    const page = await httpService.getPaginated<ApiRole>(
      EP.list,
      buildRoleParams(params),
      { signal },
    );
    return { ...page, items: page.items.map(adaptRole) };
  },

  async getById(id: number, signal?: AbortSignal): Promise<Role> {
    const raw = await httpService.get<ApiRole>(EP.byId(id), undefined, { signal });
    return adaptRole(raw);
  },

  async create(values: RoleFormValues): Promise<Role> {
    const raw = await httpService.post<ApiRole>(EP.list, buildRolePayload(values));
    return adaptRole(raw);
  },

  async update(id: number, values: RoleFormValues): Promise<Role> {
    const raw = await httpService.put<ApiRole>(EP.byId(id), buildRolePayload(values));
    return adaptRole(raw);
  },

  remove: (id: number) =>
    httpService.delete<unknown>(EP.byId(id)),

  async syncPermissions(id: number, permissionIds: number[]): Promise<Role> {
    const raw = await httpService.post<ApiRole>(
      EP.syncPermissions(id),
      buildSyncPermissionsPayload(permissionIds),
    );
    return adaptRole(raw);
  },

  async desyncPermissions(id: number, permissionIds: number[]): Promise<Role> {
    const raw = await httpService.post<ApiRole>(
      EP.desyncPermissions(id),
      buildDesyncPermissionsPayload(permissionIds),
    );
    return adaptRole(raw);
  },
};
