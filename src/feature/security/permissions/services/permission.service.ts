// src/feature/security/permissions/services/permission.service.ts
import type { PaginatedResponse, RequestParams } from "@/shared/api/api.types";
import { httpService } from "@/shared/api/http.service";

import {
  adaptPermission,
  adaptPermissionGroups,
  buildPermissionParams,
  buildPermissionPayload,
} from "../adapters/permission.adapter";
import { PERMISSION_ENDPOINTS as EP } from "../config/permission.endpoints";
import type { PermissionFormValues } from "../schemas/permission.schema";
import type { ApiPermission, Permission, PermissionGroup } from "../types/permission.types";

export const permissionService = {
  
  async list(params: RequestParams, signal?: AbortSignal): Promise<PaginatedResponse<Permission>> {
    const page = await httpService.getPaginated<ApiPermission>(
      EP.list,
      buildPermissionParams(params),
      { signal },
    );
    return { ...page, items: page.items.map(adaptPermission) };
  },

  async groups(signal?: AbortSignal): Promise<PermissionGroup[]> {
    const raw = await httpService.get<unknown>(EP.groups, undefined, { signal });
    return adaptPermissionGroups(raw);
  },

  async getById(id: number, signal?: AbortSignal): Promise<Permission> {
    const raw = await httpService.get<ApiPermission>(EP.byId(id), undefined, { signal });
    return adaptPermission(raw);
  },

  create: (values: PermissionFormValues) =>
    httpService.post<ApiPermission>(EP.list, buildPermissionPayload(values)),

  update: (id: number, values: PermissionFormValues) =>
    httpService.put<ApiPermission>(EP.byId(id), buildPermissionPayload(values)),

  remove: (id: number) =>
    httpService.delete<unknown>(EP.byId(id)),
};
