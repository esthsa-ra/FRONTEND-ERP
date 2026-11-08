export type DatePreset =
  | "today"
  | "yesterday"
  | "last7"
  | "last30"
  | "thisMonth"
  | "lastMonth"
  | "thisYear";

export const DATE_PRESET_OPTIONS: ReadonlyArray<{ label: string; value: DatePreset }> = [
  { label: "Hoy", value: "today" },
  { label: "Ayer", value: "yesterday" },
  { label: "Últimos 7 días", value: "last7" },
  { label: "Últimos 30 días", value: "last30" },
  { label: "Este mes", value: "thisMonth" },
  { label: "Mes anterior", value: "lastMonth" },
  { label: "Este año", value: "thisYear" },
];
