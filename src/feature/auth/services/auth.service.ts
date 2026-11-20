//src/feature/auth/services/auth.service.ts
//funcion : Este servicio proporciona funciones para manejar la autenticación del usuario, incluyendo inicio de sesión, 
// obtención de información del usuario autenticado, cierre de sesión, cambio de sucursal activa y obtención de opciones 
// de sucursal. Facilita la comunicación con el backend y la adaptación de los datos recibidos a un formato utilizable 
// en la aplicación frontend.

import { httpService } from "@/shared/api/http.service";

import {
  adaptBranchOptions,
  adaptLoginToken,
  adaptViewer,
  buildLoginPayload,
  buildSwitchBranchPayload,
} from "../adapters/auth.adapter";
import { AUTH_ENDPOINTS as EP } from "../config/auth.endpoints";
import type { ApiMe, BranchOption, LoginCredentials, Viewer } from "../types/auth.types";

export const authService = {
  /** Devuelve el token. skipAuthHandling: un 401 aquí es "credenciales incorrectas", no sesión caducada */
  async login(credentials: LoginCredentials): Promise<string> {
    const raw = await httpService.post<unknown>(EP.login, buildLoginPayload(credentials), {
      skipAuthHandling: true,
    });
    return adaptLoginToken(raw);
  },

  async me(signal?: AbortSignal): Promise<Viewer> {
    const dto = await httpService.get<ApiMe>(EP.me, undefined, { signal });
    return adaptViewer(dto);
  },

  logout: () => httpService.post<unknown>(EP.logout),

  /** El backend persiste current_branch_id; después hay que refrescar /me */
  switchBranch: (branchId: number) =>
    httpService.post<unknown>(EP.switchBranch, buildSwitchBranchPayload(branchId)),

  async getBranchOptions(signal?: AbortSignal): Promise<BranchOption[]> {
    const raw = await httpService.get<unknown>(EP.branchOptions, undefined, { signal });
    return adaptBranchOptions(raw);
  },
};
