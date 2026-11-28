import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

function Home() {
  const [isExiting, setIsExiting] = useState(false);
  const navigate = useNavigate();

  const handleExplore = () => {
    setIsExiting(true);

    setTimeout(() => {
      navigate("/portfolio");
    }, 600);
  };

  return (
    <section
      id="home"
      className={`grain relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-bg px-5 py-16 sm:px-6 sm:py-20 ${
        isExiting ? "page-exit" : "page-enter"
      }`}
    >
      {/* Dekorasi latar */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-24 top-10 h-72 w-72 animate-float rounded-full bg-accent/25 blur-3xl sm:h-96 sm:w-96" />
        <div className="absolute -right-20 bottom-0 h-80 w-80 animate-float-delayed rounded-full bg-surface blur-3xl sm:h-[28rem] sm:w-[28rem]" />
      </div>

      {/* Cincin orbit */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2"
      >
        <div className="relative h-[34rem] w-[34rem] rounded-full border border-line/70 sm:h-[46rem] sm:w-[46rem]">
          <div className="absolute inset-12 rounded-full border border-dashed border-line/60 sm:inset-20" />
          <div className="absolute inset-0 animate-orbit">
            <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_24px_var(--c-glow)]" />
          </div>
        </div>
      </div>

      {/* Bar atas */}
      <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-5 sm:px-8 sm:py-6">
        <span className="font-display text-xl font-semibold tracking-tight text-ink">
          AR<span className="text-accent">.</span>
        </span>
        <ThemeToggle />
      </div>

      {/* Konten */}
      <div className="relative z-10 w-full max-w-4xl text-center">
        <div className="animate-fade-up mb-6 sm:mb-8">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/70 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-ink/80 backdrop-blur sm:text-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Welcome to My Portfolio
          </p>
        </div>

        <h1
          className="animate-fade-up text-5xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl md:text-8xl"
          style={{ animationDelay: "120ms" }}
        >
          <span className="block">Adi Muchamad</span>
          <span className="block text-accent">Rafly</span>
        </h1>

        <p
          className="animate-fade-up mt-6 text-lg font-medium text-ink/80 sm:text-xl md:mt-8 md:text-2xl"
          style={{ animationDelay: "240ms" }}
        >
          Informatics Engineering Student
        </p>

        <p
          className="animate-fade-up mx-auto mt-5 max-w-2xl text-sm leading-7 text-ink/75 sm:text-base sm:leading-8 md:text-lg"
          style={{ animationDelay: "340ms" }}
        >
          Selamat datang di portfolio saya. Di sini kamu dapat melihat
          pengalaman, project, kemampuan, dan berbagai hal yang saya kembangkan
          selama belajar di bidang teknologi.
        </p>

        <div
          className="animate-fade-up mt-9 md:mt-11"
          style={{ animationDelay: "460ms" }}
        >
          <button
            type="button"
            onClick={handleExplore}
            className="group inline-flex items-center gap-3 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-on-accent shadow-lg shadow-accent/25 transition-all duration-300 hover:-translate-y-1 hover:bg-accent-hover hover:shadow-xl hover:shadow-accent/30 sm:text-base"
          >
            Explore Portfolio
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

export default Home;