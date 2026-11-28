import Reveal from "./Reveal";

function Projects() {
  const projects = [
    {
      title: "Informatika Coding Camp Season 4 #FullStack",
      description:
        "Sebuah program organisasi mahasiswa yang mengajak para mahasiswa untuk belajar memahami frontend dan backend lalu membuat project-nya masing-masing.",
      technologies: [
        "React",
        "HTML",
        "CSS",
        "JavaScript",
        "Tailwind CSS",
        "Node.js",
        "MySQL",
        "Prisma",
        "Git",
        "GitHub",
        "VS Code",
      ],
      github: "https://github.com/raflyadi1125/project_icc_full-stuck/tree/main",
    },
    {
      title: "Website HIMATIF",
      description:
        "Website organisasi mahasiswa yang dikembangkan untuk menampilkan informasi, kegiatan, dan berbagai kebutuhan organisasi.",
      technologies: ["React", "JavaScript", "CSS", "Node.js"],
      github: "https://github.com/himatifuninus/profile-HIMATIF",
    },
    {
      title: "Informatika Coding Camp Season 5 #FullStack",
      description:
        "Sebuah program organisasi mahasiswa yang mengajak para mahasiswa untuk belajar mendalami frontend dan backend dari project-nya yang sudah di buat.",
      technologies: [
        "React",
        "HTML",
        "CSS",
        "JavaScript",
        "Tailwind CSS",
        "Node.js",
        "MySQL",
        "Prisma",
        "Git",
        "GitHub",
        "VS Code",
      ],
      github: "https://github.com/raflyadi1125/ICC_Season_5",
    },
    {
      title: "Mini Cashier",
      description:
        "Aplikasi kasir sederhana untuk membantu proses pencatatan produk, transaksi, dan perhitungan total pembayaran.",
      technologies: ["Python"],
      github: "https://github.com/raflyadi1125/kasir-python",
    },
    {
      title: "Portfolio Vol-1",
      description:
        "Website portofolio pribadi pertama yang dibuat untuk menampilkan profil, pengalaman, keahlian, dan kumpulan proyek/sertifikat yang telah saya selesaikan.",
      technologies: ["HTML"],
      github: "https://github.com/raflyadi1125/raflyadi1125.github.io",
    },
  ];

  return (
    <section
      id="projects"
      className="relative isolate min-h-[80vh] overflow-hidden bg-bg px-5 py-20 sm:px-6 sm:py-24 md:px-12 lg:px-24"
    >
      {/* Angka dekoratif */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 top-6 -z-10 select-none font-display text-[10rem] font-bold leading-none text-accent/10 sm:text-[16rem]"
      >
        04
      </span>

      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-accent sm:text-sm">
            <span className="h-px w-8 bg-accent" />
            Portofolio
          </p>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="mb-10 mt-4 text-4xl font-semibold tracking-tight text-ink sm:text-5xl md:mb-14 md:text-6xl">
            My <span className="text-accent">Projects</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={(index % 2) * 120}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface/50 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-xl hover:shadow-accent/10 sm:p-6 md:p-7">
                {/* Cahaya saat hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/0 blur-3xl transition-colors duration-500 group-hover:bg-accent/20"
                />

                <div className="relative mb-5 flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-accent/15 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-on-accent">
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
                      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                    </svg>
                  </span>

                  <span className="font-display text-3xl font-semibold text-accent/40 transition-colors duration-300 group-hover:text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="relative mb-3 break-words text-xl font-semibold leading-snug text-ink sm:text-2xl">
                  {project.title}
                </h3>

                <p className="relative mb-5 text-sm leading-7 text-ink/75 sm:text-base sm:leading-7">
                  {project.description}
                </p>

                <div className="relative mb-6 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      className="rounded-full border border-line bg-bg px-3 py-1.5 text-xs font-medium text-ink/80"
                      key={technology}
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="relative mt-auto">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link inline-flex items-center gap-2 rounded-full border border-accent px-5 py-2.5 text-sm font-semibold text-accent no-underline transition-all duration-300 hover:bg-accent hover:text-on-accent"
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
                    GitHub
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                    >
                      <path d="M7 17L17 7M8 7h9v9" />
                    </svg>
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;