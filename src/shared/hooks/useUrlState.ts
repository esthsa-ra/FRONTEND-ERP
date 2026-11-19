//src/shared/hooks/useUrlState.ts
//funcion useUrlState: Proporciona un hook personalizado para manejar el estado sincronizado con la URL en React. 
//Permite gestionar valores de estado que se reflejan en los parámetros de búsqueda de la URL,
//facilitando la navegación y el mantenimiento del estado de la aplicación entre diferentes vistas.

import { useCallback, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

export type UrlValue = string | number | boolean | undefined;
export type UrlState = Record<string, UrlValue>;

function parseValue(raw: string, fallback: UrlValue): UrlValue {
  if (typeof fallback === "number") {
    const parsed = Number(raw);
    return Number.isNaN(parsed) ? fallback : parsed;
  }
  if (typeof fallback === "boolean") return raw === "true";
  return raw;
}

/**
 * Estado sincronizado con la URL (?page=2&search=ana).
 * - El tipo de cada valor se infiere del default (number, boolean o string).
 * - Los valores iguales al default o vacíos se quitan de la URL.
 * - Para que un filtro se pueda "limpiar", su default debe ser undefined o "".
 */
export function useUrlState<T extends UrlState>(defaults: T) {
  const [initialDefaults] = useState(defaults);
  const [params, setParams] = useSearchParams();

  const state = useMemo(() => {
    const result: UrlState = { ...initialDefaults };
    for (const key of Object.keys(initialDefaults)) {
      const raw = params.get(key);
      if (raw !== null) result[key] = parseValue(raw, initialDefaults[key]);
    }
    return result as T;
  }, [params, initialDefaults]);

  const setState = useCallback(
    (patch: Partial<T>, options: { replace?: boolean } = {}) => {
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          for (const [key, value] of Object.entries(patch)) {
            const isEmpty = value === undefined || value === "" || value === initialDefaults[key];
            if (isEmpty) next.delete(key);
            else next.set(key, String(value));
          }
          return next;
        },
        { replace: options.replace ?? true },
      );
    },
    [setParams, initialDefaults],
  );

  return [state, setState] as const;
}
