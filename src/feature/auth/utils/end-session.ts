//src/feature/auth/utils/end-session.ts
//funcion : Este archivo contiene la función endSession, que maneja el proceso de cierre de sesión del usuario, 
// incluyendo la limpieza del estado local y la redirección a la página de inicio de sesión. 
// Garantiza que la sesión se termine de manera segura y consistente en toda la aplicación.
import { ROUTES } from "@/shared/config/routes.constants";
import { tokenManager, type LogoutReason } from "@/shared/lib/token-manager";

import { useAuthStore } from "../store/auth.store";

let ending = false;

/**
 * Único camino para terminar la sesión local (logout, 401, expiración por inactividad).
 * Recarga en /login: deja la memoria limpia (stores y caché de React Query).
 * Varias llamadas simultáneas (peticiones en paralelo con 401) se ejecutan una sola vez.
 */
export function endSession(reason?: LogoutReason): void {
  if (ending) return;
  ending = true;

  useAuthStore.getState().clearToken();
  if (reason) tokenManager.setLogoutReason(reason);

  if (window.location.pathname === ROUTES.login) {
    ending = false; // ya estamos en login: el store limpio basta para actualizar la UI
    return;
  }
  window.location.assign(ROUTES.login);
}
