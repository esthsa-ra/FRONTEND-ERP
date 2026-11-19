// src/app/config/http.setup.ts
// funcion: Configura los interceptores del cliente HTTP inyectando el token de autenticación,
//          validando expiración, registrando actividad del usuario y gestionando el cierre
//          de sesión único con limpieza de memoria y redirección a /login ante errores 401.

import { setupHttpInterceptors, type UnauthorizedReason } from "@/shared/api/http-client";
import { ROUTES } from "@/shared/config/routes.constants";
import { tokenManager } from "@/shared/lib/token-manager";

let handlingUnauthorized = false;

/**
 * Varias peticiones en paralelo pueden devolver 401 a la vez: solo la primera cierra la sesión.
 * Recarga completa a /login = memoria limpia (stores, caché de React Query).
 * El motivo viaja por sessionStorage para que LoginPage lo muestre.
 */
function handleUnauthorized(reason: UnauthorizedReason): void {
  if (handlingUnauthorized) return;
  handlingUnauthorized = true;

  tokenManager.clear();
  tokenManager.setLogoutReason(reason);

  if (window.location.pathname !== ROUTES.login) {
    window.location.assign(ROUTES.login);
  } else {
    handlingUnauthorized = false;
  }
}

/** Cablea el cliente HTTP (shared) con el token. En la Fase 4 no cambia: el token ya vive aquí. */
export function setupHttp(): void {
  setupHttpInterceptors({
    getToken: tokenManager.getToken,
    isSessionExpired: tokenManager.isSessionExpired,
    touchActivity: () => tokenManager.updateLastActivity(),
    onUnauthorized: handleUnauthorized,
  });
}
