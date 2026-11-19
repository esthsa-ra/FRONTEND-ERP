//src/shared/api/http-client.ts
//funcion http-client: Configura un cliente HTTP utilizando Axios para interactuar con la API. 
//Incluye interceptores para manejar la autenticación, expiración de sesión y errores de respuesta. 
//Proporciona una función para configurar los interceptores con los manejadores necesarios.

import axios, { type AxiosError } from "axios";

import { ApiError } from "./error.handler";

declare module "axios" {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  interface AxiosRequestConfig<D = any> {
    /** true = sin token y sin tratamiento de 401 (login, endpoints públicos) */
    skipAuthHandling?: boolean;
  }
}

/** Instancia única. NO conoce stores ni features: todo lo de negocio se inyecta abajo. */
export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: Number(import.meta.env.VITE_API_TIMEOUT) || 15000,
  headers: { Accept: "application/json" },
});

export type UnauthorizedReason = "expired" | "unauthorized";

export interface HttpInterceptorHandlers {
  getToken: () => string | null;
  isSessionExpired: () => boolean;
  touchActivity: () => void;
  onUnauthorized: (reason: UnauthorizedReason) => void;
}

let teardown: (() => void) | null = null;

/** Se llama una sola vez desde app/providers/http.setup.ts. Devuelve una función de limpieza. */
export function setupHttpInterceptors(handlers: HttpInterceptorHandlers): () => void {
  teardown?.(); // evita interceptores duplicados (HMR / StrictMode)

  const requestId = apiClient.interceptors.request.use((config) => {
    if (config.skipAuthHandling) return config;

    const token = handlers.getToken();
    if (!token) return config;

    if (handlers.isSessionExpired()) {
      handlers.onUnauthorized("expired");
      const error = new ApiError("Tu sesión expiró por inactividad.", { status: 401 });
      error.alreadyNotified = true;
      return Promise.reject(error);
    }

    config.headers.Authorization = `Bearer ${token}`;
    handlers.touchActivity();
    return config;
  });

  const responseId = apiClient.interceptors.response.use(
    (response) => response,
    (error: unknown) => {
      if (axios.isAxiosError(error)) {
        const sentToken = Boolean(error.config?.headers?.Authorization);
        if (error.response?.status === 401 && !error.config?.skipAuthHandling && sentToken) {
          handlers.onUnauthorized("unauthorized");
          // Marca para que los hooks no dupliquen el aviso
          (error as AxiosError & { alreadyNotified?: boolean }).alreadyNotified = true;
        }
      }
      return Promise.reject(error);
    },
  );

  teardown = () => {
    apiClient.interceptors.request.eject(requestId);
    apiClient.interceptors.response.eject(responseId);
    teardown = null;
  };
  return teardown;
}
