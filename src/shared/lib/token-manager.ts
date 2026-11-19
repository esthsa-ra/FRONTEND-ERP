//src/shared/lib/token-manager.ts
//funcion token-manager: Proporciona funciones utilitarias para manejar tokens de autenticación y la actividad de sesión en la aplicación. 
//Incluye funciones para obtener, establecer y eliminar tokens, así como para rastrear la actividad del usuario y determinar 
//si la sesión ha expirado, facilitando la gestión de la autenticación y la seguridad de la aplicación.

import {
  SESSION_ACTIVITY_THROTTLE_MS,
  SESSION_MAX_INACTIVITY_MS,
} from "@/shared/config/session.constants";

const TOKEN_KEY = "erp.token";
const ACTIVITY_KEY = "erp.last_activity";
const LOGOUT_REASON_KEY = "erp.logout_reason";

export type LogoutReason = "expired" | "unauthorized";

function read(storage: Storage, key: string): string | null {
  try {
    return storage.getItem(key);
  } catch {
    return null;
  }
}

function write(storage: Storage, key: string, value: string): void {
  try {
    storage.setItem(key, value);
  } catch {
    /* almacenamiento bloqueado o lleno: se ignora */
  }
}

function remove(storage: Storage, key: string): void {
  try {
    storage.removeItem(key);
  } catch {
    /* noop */
  }
}

let lastWrite = 0;

function getLastActivity(): number | null {
  const raw = read(localStorage, ACTIVITY_KEY);
  const value = raw ? Number(raw) : NaN;
  return Number.isFinite(value) ? value : null;
}

/** Fuente de verdad del token y la actividad. auth.store lo refleja para que React reaccione. */
export const tokenManager = {
  getToken: (): string | null => read(localStorage, TOKEN_KEY),

  setToken(token: string): void {
    write(localStorage, TOKEN_KEY, token);
    tokenManager.updateLastActivity(true);
  },

  /** force = true ignora el throttle (ej. botón "Continuar sesión") */
  updateLastActivity(force = false): void {
    const now = Date.now();
    if (!force && now - lastWrite < SESSION_ACTIVITY_THROTTLE_MS) return;
    lastWrite = now;
    write(localStorage, ACTIVITY_KEY, String(now));
  },

  /** Milisegundos que le quedan a la sesión (Infinity si no hay token) */
  getRemainingMs(): number {
    if (!tokenManager.getToken()) return Number.POSITIVE_INFINITY;
    const last = getLastActivity();
    if (last === null) return SESSION_MAX_INACTIVITY_MS;
    return Math.max(0, SESSION_MAX_INACTIVITY_MS - (Date.now() - last));
  },

  isSessionExpired(): boolean {
    if (!tokenManager.getToken()) return false;
    return tokenManager.getRemainingMs() <= 0;
  },

  clear(): void {
    remove(localStorage, TOKEN_KEY);
    remove(localStorage, ACTIVITY_KEY);
    lastWrite = 0;
  },

  /** Para que LoginPage explique por qué se cerró la sesión tras el reload */
  setLogoutReason: (reason: LogoutReason): void => write(sessionStorage, LOGOUT_REASON_KEY, reason),

  consumeLogoutReason(): LogoutReason | null {
    const value = read(sessionStorage, LOGOUT_REASON_KEY);
    remove(sessionStorage, LOGOUT_REASON_KEY);
    return value === "expired" || value === "unauthorized" ? value : null;
  },
};
