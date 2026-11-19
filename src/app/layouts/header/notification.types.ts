//src/app/layouts/header/notification.types.ts
//funcion: Tipos de datos que espera NotificationsMenu. 
// Cuando exista features/notifications, estos tipos se mudan allá.
// Deben ser alertas ÚTILES para el trabajo (accionables), no un listado de mensajes.
/**
 * Forma que espera NotificationsMenu. Cuando exista features/notifications, estos tipos se mudan allá.
 * Deben ser alertas ÚTILES para el trabajo (accionables), no un listado de mensajes.
 */
export type NotificationType = "inventory" | "request" | "transfer" | "expiring" | "system";

export interface HeaderNotification {
  id: string;
  type: NotificationType;
  title: string;
  description?: string;
  /** Pantalla a la que lleva la alerta */
  href?: string;
  read?: boolean;
}

export const NOTIFICATION_LABELS: Record<NotificationType, string> = {
  inventory: "Alertas de inventario",
  request: "Solicitudes pendientes",
  transfer: "Transferencias recibidas",
  expiring: "Productos por vencer",
  system: "Notificaciones del sistema",
};
