//src/shared/lib/date.utils.ts
//funcion date.utils: Proporciona funciones utilitarias para manejar fechas en la aplicación. 
//Incluye funciones para analizar, formatear y convertir fechas a formatos específicos para su uso en la API.

import dayjs, { type Dayjs } from "dayjs";
import "dayjs/locale/es";

dayjs.locale("es");

/**
 * El backend manda "2026-10-23 19:45:30" (sin zona) o ISO "…Z". dayjs entiende ambos.
 * Ojo: el formato sin zona se interpreta en hora local del navegador.
 */
export function parseApiDate(value?: string | null): Dayjs | null {
  if (!value) return null;
  const parsed = dayjs(value);
  return parsed.isValid() ? parsed : null;
}

export function formatDate(value?: string | null, pattern = "DD/MM/YYYY", fallback = "—"): string {
  return parseApiDate(value)?.format(pattern) ?? fallback;
}

export function formatDateTime(value?: string | null, fallback = "—"): string {
  return formatDate(value, "DD/MM/YYYY HH:mm", fallback);
}

/** Fecha lista para enviar a la API: YYYY-MM-DD */
export const toApiDate = (value: Dayjs | Date | string): string => dayjs(value).format("YYYY-MM-DD");
