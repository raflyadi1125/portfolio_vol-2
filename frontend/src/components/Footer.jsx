import { Link } from "react-router-dom";

const footerLinkClass =
  "relative text-sm font-medium text-ink/75 no-underline transition-colors duration-200 hover:text-accent after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-accent after:transition-all after:duration-300 hover:after:w-full";

function Footer({ onHome }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative isolate overflow-hidden border-t border-line bg-surface/60 px-5 py-14 sm:px-6 sm:py-16 md:px-12 lg:px-24">
      {/* Dekorasi latar */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-48 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-3xl" />
      </div>

      <div className="mx-auto max-w-4xl text-center">
        <span className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-full bg-accent font-display text-lg font-semibold text-on-accent">
          AR
        </span>

        <h3 className="mb-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          Adi Muchamad Rafly
        </h3>

        <p className="mx-auto max-w-2xl text-sm leading-7 text-ink/75 sm:text-base">
          Saya Adi MR, saya mahasiswa Teknik informatika yang memiliki minat
          untuk memasuki ke dalam dunia teknologi dan pengembangan perangkat
          lunak.
        </p>

        <nav
          aria-label="Footer"
          className="my-8 flex flex-wrap justify-center gap-x-6 gap-y-3 sm:my-9 sm:gap-x-8"
        >
          <Link
            to="/"
            onClick={(event) => {
              event.preventDefault();
              onHome();
            }}
            className={footerLinkClass}
          >
            Home
          </Link>

          <a href="#about" className={footerLinkClass}>
            About
          </a>

          <a href="#education" className={footerLinkClass}>
            Education
          </a>

          <a href="#projects" className={footerLinkClass}>
            Projects
          </a>

          <a href="#contact" className={footerLinkClass}>
            Contact
          </a>
        </nav>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-line pt-6 sm:flex-row">
          <p className="text-xs text-ink/70 sm:text-sm">
            © 2026 Adi Muchamad Rafly. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 rounded-full border border-line bg-bg px-4 py-2 text-xs font-medium text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent sm:text-sm"
          >
            Kembali ke atas
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5"
            >
              <path d="M12 19V5M6 11l6-6 6 6" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;