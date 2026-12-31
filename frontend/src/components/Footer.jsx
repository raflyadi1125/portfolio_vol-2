const links = [
  { id: "about", label: "About" },
  { id: "portfolio", label: "Portfolio" },
  { id: "contact", label: "Contact" },
];

const pill =
  "rounded-full border border-line bg-surface/50 px-4 py-2 text-sm font-medium text-ink no-underline transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-on-accent";

function Footer({ onHome }) {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-bg to-accent/20 px-5 pb-8 pt-16">
      {/* Cahaya biru di balik kaca */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-16 top-10 h-64 w-64 animate-float rounded-full bg-accent/30 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-16 bottom-0 h-72 w-72 animate-float-delayed rounded-full bg-accent/20 blur-3xl" />

      <div className="relative mx-auto max-w-5xl rounded-3xl border border-line bg-surface/40 p-6 shadow-2xl backdrop-blur-xl sm:p-10">
        <div className="flex flex-col gap-8 text-center md:flex-row md:items-center md:justify-between md:text-left">
          <div className="max-w-md">
            <h2 className="text-2xl font-bold text-ink sm:text-3xl">
              Adi Muchamad <span className="text-accent">Rafly</span>
            </h2>
            <p className="mt-3 text-sm leading-7 text-ink/75">
              Mahasiswa Teknik Informatika yang berminat pada dunia teknologi dan
              pengembangan perangkat lunak.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-2">
            <button type="button" onClick={onHome} className={pill}>Home</button>
            {links.map(({ id, label }) => (
              <a key={id} href={`#${id}`} className={pill}>{label}</a>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 sm:flex-row">
          <p className="text-xs text-ink/70">© {new Date().getFullYear()} Adi Muchamad Rafly. All rights reserved.</p>
          <button type="button" onClick={onHome} aria-label="Kembali ke atas"
            className="grid h-11 w-11 place-items-center rounded-full bg-accent text-lg text-on-accent shadow-lg shadow-accent/30 transition-transform hover:-translate-y-1">
            ↑
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;