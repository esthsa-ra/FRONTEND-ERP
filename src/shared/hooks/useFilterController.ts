//src/shared/hooks/useFilterController.ts
//funcion useFilterController: Proporciona un hook personalizado para manejar la lógica de 
//filtros en la aplicación. Permite gestionar valores de filtros, chips de filtros, cambios 
//pendientes y acciones como aplicar, descartar y limpiar filtros. Facilita la integración de 
//filtros en componentes de interfaz de usuario.

import { useCallback, useMemo, useState } from "react";

import { formatDate } from "@/shared/lib/date.utils";
import type { FilterChip, FilterField, FilterValue } from "@/shared/types/filter-field.types";

type FilterValues = Record<string, FilterValue>;

const isEmpty = (value: FilterValue): boolean => value === undefined || value === "";

function buildChips(fields: FilterField[], values: FilterValues): FilterChip[] {
  const chips: FilterChip[] = [];

  for (const field of fields) {
    if (field.type === "date-range") {
      const from = values[field.fromKey];
      const to = values[field.toKey];
      if (isEmpty(from) && isEmpty(to)) continue;
      chips.push({
        id: field.key,
        label: field.label,
        valueLabel: `${formatDate(String(from ?? ""), "DD/MM/YYYY", "…")} – ${formatDate(String(to ?? ""), "DD/MM/YYYY", "…")}`,
        keys: [field.fromKey, field.toKey],
      });
      continue;
    }

    const value = values[field.key];
    if (isEmpty(value)) continue;

    let valueLabel = String(value);
    if (field.type === "select") {
      valueLabel = field.options.find((o) => String(o.value) === String(value))?.label ?? valueLabel;
    } else if (field.type === "boolean") {
      const isTrue = value === true || value === "true";
      valueLabel = isTrue ? (field.trueLabel ?? "Sí") : (field.falseLabel ?? "No");
    }

    chips.push({ id: field.key, label: field.label, valueLabel, keys: [field.key] });
  }

  return chips;
}

/**
 * Filtros con borrador: el usuario edita en el panel y solo al "Aplicar" se envían a la tabla.
 * `fields` debe ser una constante estable (el *-filters.config.ts de la feature).
 */
export function useFilterController(
  fields: FilterField[],
  value: FilterValues,
  onApply: (patch: FilterValues) => void,
) {
  const [overrides, setOverrides] = useState<FilterValues>({});

  const draft = useMemo<FilterValues>(() => ({ ...value, ...overrides }), [value, overrides]);
  const chips = useMemo(() => buildChips(fields, value), [fields, value]);

  const setDraft = useCallback(
    (patch: FilterValues) => setOverrides((prev) => ({ ...prev, ...patch })),
    [],
  );

  const discard = useCallback(() => setOverrides({}), []);

  const apply = useCallback(() => {
    onApply(overrides);
    setOverrides({});
  }, [onApply, overrides]);

  const allKeys = useMemo(
    () => fields.flatMap((f) => (f.type === "date-range" ? [f.fromKey, f.toKey] : [f.key])),
    [fields],
  );

  const clearAll = useCallback(() => {
    onApply(Object.fromEntries(allKeys.map((key) => [key, undefined])));
    setOverrides({});
  }, [allKeys, onApply]);

  const removeChip = useCallback(
    (chip: FilterChip) => onApply(Object.fromEntries(chip.keys.map((key) => [key, undefined]))),
    [onApply],
  );

  return {
    draft,
    chips,
    activeCount: chips.length,
    hasPendingChanges: Object.keys(overrides).length > 0,
    setDraft,
    apply,
    discard,
    clearAll,
    removeChip,
  };
}
