import { Button } from "@/shared/components/atoms/Button";
import { Moon, Sun } from "lucide-react";
import { useUIStore } from "@/shared/store/ui.store";

export const ThemeToggle = () => {
  const theme = useUIStore((s) => s.theme);
  const toggleTheme = useUIStore((s) => s.toggleTheme);

  return (
    <Button
      type="text"
      icon={theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
      onClick={toggleTheme}
    />
  );
};
