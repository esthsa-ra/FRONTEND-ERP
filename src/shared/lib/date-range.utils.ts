//src/shared/lib/date-range.utils.ts
//funcion date-range.utils: Proporciona funciones utilitarias para manejar rangos de fechas en la aplicación. 
//Incluye funciones para obtener rangos de fechas predefinidos, validar rangos de fechas y convertir rangos 
//de fechas a parámetros de solicitud específicos para su uso en llamadas a la API.

import dayjs from "dayjs";

import type { RequestParams } from "@/shared/api/api.types";
import type { DatePreset } from "@/shared/config/time-filter.constants";

import { toApiDate } from "./date.utils";

export interface DateRange {
  /** YYYY-MM-DD */
  from?: string;
  to?: string;
}

export function getPresetRange(preset: DatePreset): Required<DateRange> {
  const today = dayjs();
  switch (preset) {
    case "today":
      return { from: toApiDate(today), to: toApiDate(today) };
    case "yesterday": {
      const d = today.subtract(1, "day");
      return { from: toApiDate(d), to: toApiDate(d) };
    }
    case "last7":
      return { from: toApiDate(today.subtract(6, "day")), to: toApiDate(today) };
    case "last30":
      return { from: toApiDate(today.subtract(29, "day")), to: toApiDate(today) };
    case "thisMonth":
      return { from: toApiDate(today.startOf("month")), to: toApiDate(today.endOf("month")) };
    case "lastMonth": {
      const m = today.subtract(1, "month");
      return { from: toApiDate(m.startOf("month")), to: toApiDate(m.endOf("month")) };
    }
    case "thisYear":
      return { from: toApiDate(today.startOf("year")), to: toApiDate(today.endOf("year")) };
  }
}

export function isValidRange(range: DateRange): boolean {
  if (!range.from || !range.to) return true;
  return !dayjs(range.from).isAfter(dayjs(range.to));
}

/** Traduce el rango a los nombres de parámetro que use cada endpoint */
export function toRangeParams(
  range: DateRange,
  keys: { from: string; to: string } = { from: "from", to: "to" },
): RequestParams {
  return { [keys.from]: range.from, [keys.to]: range.to };
}
