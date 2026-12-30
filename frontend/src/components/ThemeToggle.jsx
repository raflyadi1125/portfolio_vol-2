import { useTheme } from "../hooks/useTheme";
import IkonTema from "./IkonTema";

function ThemeToggle({ className = "" }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={(event) => toggleTheme(event)}
      aria-label={isDark ? "Ganti ke mode terang" : "Ganti ke mode gelap"}
      title={isDark ? "Mode terang" : "Mode gelap"}
      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20 ${className}`}
    >
      {/* Terang = matahari, gelap = bulan sabit */}
      <IkonTema gelap={isDark} />
    </button>
  );
}

export default ThemeToggle;