import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "portfolio", label: "Portfolio" },
  { id: "contact", label: "Contact" },
];

// Animasi cairan yang naik mengisi tombol aktif
const css = `
html{scroll-behavior:smooth}
.liq{position:absolute;inset:0;overflow:hidden;border-radius:999px}
.liq::before,.liq::after{content:"";position:absolute;left:50%;width:220%;aspect-ratio:1;margin-left:-110%;
  border-radius:43%;background:var(--c-accent);top:-15%;animation:liq-naik .9s cubic-bezier(.3,.7,.2,1) both,liq-putar 5s linear infinite}
.liq::after{background:var(--c-accent-hover);opacity:.45;border-radius:40%;animation-duration:1.2s,7s}
@keyframes liq-naik{from{top:110%}}
@keyframes liq-putar{to{rotate:360deg}}
@media (prefers-reduced-motion:reduce){.liq::before,.liq::after{animation:none}}
`;

// Maskot kecil di atas menu yang aktif
function Maskot() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="absolute -top-4 left-1/2 h-5 w-5 -translate-x-1/2">
      <rect x="3" y="4" width="18" height="15" rx="7" fill="#fff" />
      <circle cx="9" cy="11" r="2" fill="#0f172a" />
      <circle cx="15" cy="11" r="2" fill="#0f172a" />
    </svg>
  );
}

function Navbar({ onHome }) {
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActiveId(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    links.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="flex justify-center px-2 pt-5">
      <style>{css}</style>
      <div className="flex items-center gap-1 rounded-full border border-white/25 bg-slate-900/35 p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,.35),0_10px_30px_rgba(0,0,0,.25)] backdrop-blur-xl backdrop-saturate-150">
        {links.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={activeId === id ? "true" : undefined}
            onClick={(e) => {
              if (id === "home") {
                e.preventDefault();
                onHome();
              }
            }}
            className="relative rounded-full px-2.5 py-2 text-xs font-semibold text-white no-underline sm:px-5 sm:text-sm"
          >
            {activeId === id && (
              <>
                <span className="liq" aria-hidden="true" />
                <Maskot />
              </>
            )}
            <span className="relative">{label}</span>
          </a>
        ))}
        <ThemeToggle />
      </div>
    </nav>
  );
}

export default Navbar;