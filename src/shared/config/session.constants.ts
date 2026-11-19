//src/shared/config/session.constants.ts
//funcion session.constants: Define constantes relacionadas con la gestión de sesiones en la 
//aplicación, incluyendo el tiempo máximo de inactividad antes de cerrar la sesión, el tiempo 
//de advertencia antes del vencimiento de la sesión, el intervalo de verificación de la sesión 
//y el tiempo de espera para evitar escribir en localStorage en cada petición.

const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;

/** Inactividad máxima antes de cerrar la sesión */
export const SESSION_MAX_INACTIVITY_MS = 3 * HOUR;
/** Cuánto antes del vencimiento se muestra el aviso */
export const SESSION_WARNING_BEFORE_MS = 5 * MINUTE;
/** Cada cuánto revisa el SessionWatcher */
export const SESSION_CHECK_INTERVAL_MS = 20 * 1000;
/** Evita escribir en localStorage en cada petición */
export const SESSION_ACTIVITY_THROTTLE_MS = 5 * 1000;
