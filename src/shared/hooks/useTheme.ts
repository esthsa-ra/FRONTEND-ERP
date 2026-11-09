//src/shared/hooks/useTheme.ts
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
