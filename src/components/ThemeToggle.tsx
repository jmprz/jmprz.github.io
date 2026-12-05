import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "../hooks/useTheme";
export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const next =
    theme === "system" ? "light" : theme === "light" ? "dark" : "system";
  const Icon = theme === "system" ? Monitor : theme === "light" ? Sun : Moon;
  return (
    <button
      className="icon-button theme-toggle"
      onClick={() => setTheme(next)}
      aria-label={`Theme: ${theme}. Switch to ${next} theme`}
      title={`Theme: ${theme}`}
    >
      <Icon size={19} />
    </button>
  );
}
