import Reveal from "./Reveal";

const highlights = [
  {
    title: "Frontend",
    text: "Tertarik pada pengembangan website, khususnya frontend.",
    icon: (
      <path d="M8 6l-6 6 6 6M16 6l6 6-6 6M14 4l-4 16" />
    ),
  },
  {
    title: "Terus Belajar",
    text: "Membuat project dan mempelajari teknologi baru.",
    icon: (
      <path d="M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3z" />
    ),
  },
  {
    title: "Organisasi",
    text: "Aktif di organisasi mahasiswa dan kegiatan kampus.",
    icon: (
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    ),
  },
];

function About() {
  return (
    <section
      id="about"
      className="relative isolate flex min-h-[80vh] items-center overflow-hidden bg-surface/40 px-5 py-20 sm:px-6 sm:py-24 md:px-12 lg:px-24"
    >
      {/* Angka dekoratif */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 top-6 -z-10 select-none font-display text-[10rem] font-bold leading-none text-accent/10 sm:text-[16rem]"
      >
        01
      </span>

      <div className="mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        {/* Judul */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <p className="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-accent sm:text-sm">
              <span className="h-px w-8 bg-accent" />
              Tentang Saya
            </p>
          </Reveal>

          <Reveal delay={100}>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-ink sm:text-5xl md:text-6xl">
              About <span className="text-accent">Me</span>
            </h2>
          </Reveal>
        </div>

        {/* Isi */}
        <div>
          <Reveal delay={150}>
            <p className="border-l-2 border-accent pl-5 font-display text-xl leading-9 text-ink sm:pl-6 sm:text-2xl sm:leading-10">
              Saya Adi MR, saya mahasiswa Teknik informatika yang memiliki minat
              untuk memasuki ke dalam dunia teknologi dan pengembangan perangkat
              lunak.
            </p>
          </Reveal>

          <Reveal delay={250}>
            <p className="mt-8 text-sm leading-7 text-ink/75 sm:text-base sm:leading-8 md:text-lg">
              Saya memiliki minat terhadap perkembangan website, khususnya
              frontend. Saya terus mengembangkan kemampuan pemrograman saya
              dengan cara membuat berbagai project dan mempelajari teknologi
              yang baru.
            </p>
          </Reveal>

          <Reveal delay={320}>
            <p className="mt-5 text-sm leading-7 text-ink/75 sm:text-base sm:leading-8 md:text-lg">
              Selain kegiatan akademik, saya juga aktif dalam organisasi
              mahasiswa dan berbagai kegiatan kampus yang membantu untuk
              perkembangan saya dari bidang komunikasi, kerja sama tim, dan
              kepemimpinan.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {highlights.map((item, index) => (
              <Reveal key={item.title} delay={400 + index * 100}>
                <div className="group h-full rounded-2xl border border-line bg-bg p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-lg hover:shadow-accent/10">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-accent/15 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-on-accent">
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
                      {item.icon}
                    </svg>
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-6 text-ink/70">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;