//src/shared/lib/notify.ts
//funcion notify: Proporciona funciones utilitarias para manejar notificaciones en la aplicación. 
//Incluye tipos y funciones para registrar controladores de notificación, emitir notificaciones y 
//gestionar colas de notificaciones, facilitando la integración de mensajes de éxito, error, advertencia 
//e información en la interfaz de usuario.

/**
 * Notificaciones usables FUERA de React (interceptores, servicios, utilidades).
 * No importa antd: app/providers/AntdBridge.tsx registra el "driver" real.
 * Si se notifica antes de que el driver exista, los avisos se encolan.
 */
export type NotifyType = "success" | "error" | "warning" | "info";

export interface NotifyOptions {
  /** Con descripción se muestra como notification; sin ella, como message (toast corto) */
  description?: string;
  duration?: number;
  /** Misma key = se reemplaza en vez de duplicarse */
  key?: string;
}

export interface NotifyPayload extends NotifyOptions {
  type: NotifyType;
  message: string;
}

export interface NotifyDriver {
  show: (payload: NotifyPayload) => void;
}

const MAX_QUEUE = 10;
let driver: NotifyDriver | null = null;
const queue: NotifyPayload[] = [];

export function registerNotifyDriver(next: NotifyDriver): void {
  driver = next;
  while (queue.length > 0) {
    const pending = queue.shift();
    if (pending) next.show(pending);
  }
}

export function unregisterNotifyDriver(current: NotifyDriver): void {
  if (driver === current) driver = null;
}

function emit(payload: NotifyPayload): void {
  if (driver) {
    driver.show(payload);
    return;
  }
  if (queue.length < MAX_QUEUE) queue.push(payload);
}

const make =
  (type: NotifyType) =>
  (message: string, options?: NotifyOptions): void =>
    emit({ type, message, ...options });

export const notify = {
  success: make("success"),
  error: make("error"),
  warning: make("warning"),
  info: make("info"),
};
