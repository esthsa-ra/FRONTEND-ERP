//src/shared/hooks/useMediaQuery.ts
//funcion useMediaQuery: Proporciona un hook personalizado para manejar consultas de medios 
//(media queries) en React. Permite detectar cambios en el tamaño de la ventana y actualizar 
//el estado del componente en consecuencia, facilitando la creación de interfaces responsivas.

import { useCallback, useSyncExternalStore } from "react";

export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    [query],
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export const useIsMobile = (): boolean => useMediaQuery("(max-width: 767px)");
