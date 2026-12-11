import { Moon, Sun } from "lucide-react";
import { useTheme } from "../../hooks/useTheme.js";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]";

export default function ThemeToggle({
  className = "",
  size = 18,
  showLabel = false,
}) {
  const { isDark, toggleTheme, themePreference } = useTheme();

  return (
    <button
      type="button"
      onClick={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();

        toggleTheme({
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
        });
      }}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode (currently ${themePreference} mode)`}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
      className={`inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition-colors duration-200 hover:border-[var(--border-strong)] hover:bg-[var(--surface-muted)] ${focusRing} ${className}`}
    >
      <span className="theme-toggle-icon text-[var(--primary)]" aria-hidden="true">
        <Sun
          size={size}
          className={`theme-toggle-symbol ${isDark ? "is-active" : "is-inactive"}`}
        />
        <Moon
          size={size}
          className={`theme-toggle-symbol ${isDark ? "is-inactive" : "is-active"}`}
        />
      </span>
      {showLabel && (
        <span className="text-sm font-medium">
          {isDark ? "Light mode" : "Dark mode"}
        </span>
      )}
    </button>
  );
}
