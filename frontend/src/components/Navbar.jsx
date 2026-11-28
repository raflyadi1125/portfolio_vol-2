import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

const links = [
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "certificates", label: "Certificates" },
  { id: "contact", label: "Contact" },
];

const desktopLink = (active) =>
  `rounded-full px-3 py-2 text-sm font-medium no-underline transition-all duration-200 ${
    active
      ? "bg-accent text-on-accent"
      : "text-ink/75 hover:bg-surface hover:text-accent"
  }`;

const mobileLink = (active) =>
  `rounded-xl px-4 py-3 text-sm font-medium no-underline transition-colors duration-200 ${
    active
      ? "bg-accent text-on-accent"
      : "text-ink/80 hover:bg-surface hover:text-accent"
  }`;

function Navbar({ onHome }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef(null);

  const handleHomeClick = (event) => {
    event.preventDefault();
    setIsMenuOpen(false);
    onHome();
  };

  const handleMenuClick = () => {
    setIsMenuOpen(false);
  };

  // Bar progres scroll + efek mengecil saat halaman di-scroll
  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const ratio = max > 0 ? Math.min(window.scrollY / max, 1) : 0;

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }
      setScrolled(window.scrollY > 8);
      if (window.scrollY < 200) setActiveId("");
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Menandai menu yang sedang aktif sesuai section di layar
  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.id))
      .filter(Boolean);

    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      className={`relative w-full border-b backdrop-blur-md transition-all duration-300 ${
        scrolled
          ? "border-line bg-bg/85 shadow-[0_10px_30px_-15px_var(--c-glow)]"
          : "border-transparent bg-bg/60"
      }`}
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between px-5 transition-all duration-300 sm:px-6 ${
          scrolled ? "py-2.5" : "py-4"
        }`}
      >
        <Link
          to="/"
          onClick={handleHomeClick}
          className="group flex items-center gap-2.5 font-display text-xl font-semibold tracking-tight text-ink no-underline transition-colors duration-200 hover:text-accent"
        >
          <span className="grid h-9 w-9 place-items-center rounded-full bg-accent text-sm font-semibold text-on-accent transition-transform duration-300 group-hover:rotate-12">
            AR
          </span>
          Portofolio
        </Link>

        {/* Menu desktop */}
        <div className="hidden items-center gap-0.5 lg:flex">
          <Link
            to="/"
            onClick={handleHomeClick}
            className={desktopLink(false)}
          >
            Home
          </Link>

          {links.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={handleMenuClick}
              aria-current={activeId === id ? "true" : undefined}
              className={desktopLink(activeId === id)}
            >
              {label}
            </a>
          ))}

          <ThemeToggle className="ml-3" />
        </div>

        {/* Tombol tema + hamburger (mobile) */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />

          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="grid h-11 w-11 place-items-center rounded-full border border-line bg-surface/70 text-ink transition-all duration-300 hover:border-accent hover:text-accent"
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="h-5 w-5"
            >
              {isMenuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      <div
        className={`grid transition-all duration-300 lg:hidden ${
          isMenuOpen
            ? "grid-rows-[1fr] opacity-100"
            : "pointer-events-none grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="flex flex-col gap-1 border-t border-line bg-bg px-4 py-3">
            <Link
              to="/"
              onClick={handleHomeClick}
              className={mobileLink(false)}
            >
              Home
            </Link>

            {links.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={handleMenuClick}
                aria-current={activeId === id ? "true" : undefined}
                className={mobileLink(activeId === id)}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Progres scroll */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5"
      >
        <div
          ref={progressRef}
          className="h-full origin-left bg-accent"
          style={{ transform: "scaleX(0)" }}
        />
      </div>
    </nav>
  );
}

export default Navbar;