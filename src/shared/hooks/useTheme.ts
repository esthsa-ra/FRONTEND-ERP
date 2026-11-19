//src/shared/hooks/useTheme.ts
//funcion useTheme: Proporciona un hook personalizado para manejar el tema de la aplicación. Permite obtener el tema actual, 
// alternar entre temas y establecer un tema específico. Facilita la integración de la funcionalidad de cambio de tema 
// en componentes de interfaz de usuario. 
import { useUIStore } from "@/shared/store/ui.store";

export const useTheme = () => {
  const theme = useUIStore((state) => state.theme);

  const toggleTheme = useUIStore((state) => state.toggleTheme);

  const setTheme = useUIStore((state) => state.setTheme);

  return {
    theme,
    toggleTheme,
    setTheme,
  };
};
