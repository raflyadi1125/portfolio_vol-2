import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

const STORAGE_KEY = "theme";
const DURATION = 750;
const listeners = new Set();

function getTheme() {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function subscribe(callback) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

function setTheme(next) {
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // localStorage bisa saja diblokir, tema tetap berganti untuk sesi ini
  }
  // flushSync: ikon matahari/bulan harus ikut berganti sebelum "foto" tema baru diambil
  flushSync(() => listeners.forEach((callback) => callback()));
}

/** Titik asal lingkaran = tengah tombol yang diklik (atau tengah layar). */
function getOrigin(event) {
  const el = event?.currentTarget;
  if (el?.getBoundingClientRect) {
    const rect = el.getBoundingClientRect();
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  }
  return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
}

function changeTheme(next, event) {
  const root = document.documentElement;
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (reduceMotion) {
    setTheme(next);
    return;
  }

  // Cara utama: lingkaran melebar dari tombol (View Transitions API)
  if (typeof document.startViewTransition === "function") {
    const { x, y } = getOrigin(event);
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    root.classList.add("theme-switching");

    const transition = document.startViewTransition(() => setTheme(next));

    transition.ready
      .then(() => {
        root.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${radius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: DURATION,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      })
      .catch(() => {});

    transition.finished.finally(() => {
      root.classList.remove("theme-switching");
    });
    return;
  }

  // Cadangan: fade warna halus untuk browser tanpa View Transitions
  root.classList.add("theme-fade");
  setTheme(next);
  window.setTimeout(() => root.classList.remove("theme-fade"), 500);
}

/**
 * Tema awal ditentukan oleh script kecil di index.html (supaya tidak
 * berkedip). Hook ini hanya membaca dan mengganti atribut data-theme.
 *
 * toggleTheme(event) -> kirim event klik agar animasi mulai dari tombolnya.
 */
export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getTheme, () => "light");

  const toggleTheme = (event) =>
    changeTheme(theme === "dark" ? "light" : "dark", event);

  return { theme, toggleTheme };
}