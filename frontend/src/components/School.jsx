import Reveal from "./Reveal";

function School() {
  const education = [
    {
      level: "SD",
      school: "SDN 158 Babakan Sari Babakan Surabaya",
      period: "2012 - 2018",
      location: "Bandung, Jawa Barat",
      maps: "https://www.google.com/maps/search/?api=1&query=SDN+158+Babakan+Sari+Babakan+Surabaya",
    },
    {
      level: "SMP",
      school: "Mts PPTQ Assalaam",
      period: "2018 - 2021",
      location: "Bandung, Jawa Barat",
      maps: "https://www.google.com/maps/search/?api=1&query=Mts+PPTQ+Assalaam",
    },
    {
      level: "SMA",
      school: "MA Plus Al-Hikam",
      period: "2021 - 2024",
      location: "Sumedang, Jawa Barat",
      maps: "https://www.google.com/maps/search/?api=1&query=MA+Plus+Al-Hikam",
    },
    {
      level: "Perguruan Tinggi",
      school: "Universitas Islam Nusantara",
      major: "Teknik Informatika",
      period: "2024 - Now",
      location: "Bandung, Jawa Barat",
      maps: "https://www.google.com/maps/search/?api=1&query=Universitas+Islam+Nusantara+Bandung",
    },
  ];

  return (
    <section
      id="education"
      className="relative isolate min-h-[80vh] overflow-hidden bg-bg px-5 py-20 sm:px-6 sm:py-24 md:px-12 lg:px-24"
    >
      {/* Angka dekoratif */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 top-6 -z-10 select-none font-display text-[10rem] font-bold leading-none text-accent/10 sm:text-[16rem]"
      >
        02
      </span>

      <div className="mx-auto max-w-4xl">
        <Reveal>
          <p className="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-accent sm:text-sm">
            <span className="h-px w-8 bg-accent" />
            Pendidikan
          </p>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="mb-12 mt-4 text-4xl font-semibold tracking-tight text-ink sm:text-5xl md:mb-16 md:text-6xl">
            Education<span className="text-accent">.</span>
          </h2>
        </Reveal>

        {/* Timeline */}
        <div className="relative pl-8 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[11px] top-2 w-px bg-gradient-to-b from-accent via-line to-line sm:left-[15px]"
          />

          <div className="flex flex-col gap-5 sm:gap-6">
            {education.map((item, index) => {
              const isCurrent = item.period.includes("Now");

              return (
                <Reveal key={item.school} delay={index * 100} className="relative">
                  {/* Titik timeline */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-7 top-7 flex h-3.5 w-3.5 sm:-left-8"
                  >
                    {isCurrent && (
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-50" />
                    )}
                    <span
                      className={`relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-accent ${
                        isCurrent ? "bg-accent" : "bg-bg"
                      }`}
                    />
                  </span>

                  <div
                    className={`rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-lg hover:shadow-accent/10 sm:p-6 md:p-7 ${
                      isCurrent
                        ? "border-accent/60 bg-surface"
                        : "border-line bg-surface/50"
                    }`}
                  >
                    <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                      <div className="min-w-0">
                        <p className="mb-2 text-xs font-medium uppercase tracking-[0.15em] text-accent sm:text-sm">
                          {item.level}
                        </p>

                        <h3 className="mb-2 break-words text-xl font-semibold text-ink sm:text-2xl">
                          {item.school}
                        </h3>

                        {item.major && (
                          <p className="mb-2 text-sm text-ink/75 sm:text-base">
                            {item.major}
                          </p>
                        )}

                        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                          <span className="inline-flex items-center gap-1.5 text-sm text-ink/70">
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                              className="h-4 w-4 text-accent"
                            >
                              <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
                              <circle cx="12" cy="10" r="3" />
                            </svg>
                            {item.location}
                          </span>

                          <a
                            href={item.maps}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-1 text-sm font-medium text-accent no-underline transition-colors duration-200 hover:text-accent-hover"
                          >
                            Lihat di Google Maps
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            >
                              <path d="M7 17L17 7M8 7h9v9" />
                            </svg>
                          </a>
                        </div>
                      </div>

                      <span
                        className={`inline-flex w-fit shrink-0 items-center rounded-full border px-3.5 py-1.5 text-xs font-semibold sm:text-sm ${
                          isCurrent
                            ? "border-accent bg-accent text-on-accent"
                            : "border-line bg-bg text-ink/75"
                        }`}
                      >
                        {item.period}
                      </span>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default School;