import Reveal from "./Reveal";

const TECH_STACK = ["React", "Tailwind CSS", "Node.js", "PostgreSQL"];

function Hero() {
  return (
    <section className="relative isolate flex min-h-[90vh] items-center overflow-hidden bg-bg px-5 py-20 sm:px-6 sm:py-24">
      {/* Dekorasi latar */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-24 top-16 h-72 w-72 animate-float rounded-full bg-accent/20 blur-3xl sm:h-96 sm:w-96" />
        <div className="absolute -left-24 bottom-20 h-64 w-64 animate-float-delayed rounded-full bg-surface blur-3xl sm:h-80 sm:w-80" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        {/* Teks */}
        <div className="text-center lg:text-left">
          <Reveal>
            <p className="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-accent sm:text-sm">
              <span className="h-px w-8 bg-accent" />
              HI! My Name
            </p>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="mt-5 text-5xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-7xl">
              <span className="block">Adi Muchamad</span>
              <span className="block text-accent">Rafly</span>
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <h2 className="mt-6 font-sans text-lg font-medium text-ink/80 sm:text-xl md:text-2xl">
              Mahasiswa Teknik Informatika
            </h2>
          </Reveal>

          <Reveal delay={300}>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-ink/75 sm:text-base sm:leading-8 md:text-lg lg:mx-0">
              Saya adalah mahasiswa Teknik Informatika yang memiliki minat dalam
              pengembangan website, pemrograman, dan teknologi.
            </p>
          </Reveal>

          <Reveal delay={400}>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4 lg:justify-start">
              <a
                href="#about"
                className="rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-on-accent no-underline shadow-lg shadow-accent/25 transition-all duration-300 hover:-translate-y-1 hover:bg-accent-hover hover:shadow-xl hover:shadow-accent/30 sm:text-base"
              >
                Tentang Saya
              </a>

              <a
                href="#contact"
                className="rounded-full border border-accent px-7 py-3.5 text-sm font-semibold text-accent no-underline transition-all duration-300 hover:-translate-y-1 hover:bg-accent hover:text-on-accent sm:text-base"
              >
                Hubungi Saya
              </a>

              <a
                href="/curriculum_vitae/CV_Adi_Muchamad_Rafly_ATS.pdf"
                download="CV_Adi_Muchamad_Rafly_ATS.pdf"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-line bg-surface px-7 py-3.5 text-sm font-semibold text-ink no-underline transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:text-accent sm:text-base"
              >
                Download CV
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                >
                  <path d="M12 3v12M6 11l6 6 6-6M5 21h14" />
                </svg>
              </a>
            </div>
          </Reveal>

          {/* Tech stack + GitHub */}
          <Reveal delay={500}>
            <div className="mt-10 flex flex-col items-center gap-4 border-t border-line pt-6 sm:flex-row sm:gap-5 lg:items-center lg:justify-start">
              <span className="text-sm text-ink/60">Stack yang saya pakai</span>

              <ul className="flex flex-wrap justify-center gap-2 lg:justify-start">
                {TECH_STACK.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-ink/80 sm:text-sm"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <a
                href="https://github.com/raflyadi1125"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Adi Muchamad Rafly"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-ink/70 transition-colors duration-300 hover:border-accent hover:text-accent"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="h-4 w-4"
                >
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                </svg>
              </a>
            </div>
          </Reveal>
        </div>

        {/* Kartu profil */}
        <Reveal delay={250} className="relative mx-auto w-full max-w-xs sm:max-w-sm">
          <div className="relative aspect-[4/5] w-full">
            {/* Tekstur titik-titik di belakang kartu */}
            <div
              aria-hidden="true"
              className="absolute -inset-10 -z-10 text-accent/40 [background-image:radial-gradient(currentColor_1.5px,transparent_1.5px)] [background-size:18px_18px] [mask-image:radial-gradient(circle,black_35%,transparent_72%)]"
            />

            {/* Ring putus-putus yang berputar pelan, dengan satu titik orbit */}
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 hidden aspect-square w-[125%] -translate-x-1/2 -translate-y-1/2 sm:block"
            >
              <div className="relative h-full w-full animate-spin rounded-full border border-dashed border-accent/40 [animation-duration:40s] motion-reduce:animate-none">
                <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-accent shadow-md shadow-accent/40" />
              </div>
            </div>

            {/* Bingkai di belakang kartu */}
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-4 translate-y-4 rounded-b-3xl rounded-t-[999px] border border-accent/60"
            />

            {/* Kartu utama */}
            <div className="relative grid h-full w-full place-items-center overflow-hidden rounded-b-3xl rounded-t-[999px] bg-surface">
              <div
                aria-hidden="true"
                className="absolute -top-10 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-accent/25 blur-3xl"
              />
              {/* Path dari folder public tidak boleh pakai "../public", cukup "/profile/..." */}
              <img
                src="/profile/Foto_Ketua_Adi-Mr.png"
                alt="Adi Muchamad Rafly"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>

            {/* Chip melayang */}
            <span className="absolute -left-3 top-1/4 animate-float rounded-full border border-line bg-bg/90 px-4 py-2 text-sm font-medium text-ink shadow-md backdrop-blur sm:-left-8">
              Web Development
            </span>
            <span className="absolute -right-3 top-[70%] animate-float-delayed sm:top-1/2 rounded-full border border-line bg-bg/90 px-4 py-2 text-sm font-medium text-ink shadow-md backdrop-blur sm:-right-8">
              Programming
            </span>
            <span className="absolute -bottom-4 left-8 animate-float rounded-full border border-line bg-bg/90 px-4 py-2 text-sm font-medium text-ink shadow-md backdrop-blur">
              Technology
            </span>

            {/* Kartu kode: elemen utama yang mencolok */}
            <div
              aria-hidden="true"
              className="absolute -bottom-10 -right-4 hidden rounded-2xl border border-line bg-bg/90 px-4 py-3 font-mono text-xs leading-6 text-ink shadow-lg backdrop-blur sm:block lg:-right-12"
            >
              <p className="text-ink/50">{"// Adi Muchamad Rafly"}</p>
              <p>
                <span className="text-accent">const</span> adi = {"{"}
              </p>
              <p className="pl-4">
                kampus: <span className="text-accent">"Teknik Informatika"</span>,
              </p>
              <p className="pl-4">
                fokus: <span className="text-accent">"Web Development"</span>,
              </p>
              <p>{"};"}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Hero;