import Reveal from "./Reveal";

function Experience() {
  // period dan links boleh dikosongkan; bagian itu otomatis tidak ditampilkan.
  const experiences = [
    {
      position: "Koordinator Pengembangan Sumber Daya Mahasiswa",
      organization: "Senat Mahasiswa Fakultas Teknik dan Pertanian",
      period: "2026 - Now",
      description:
        "Mengoordinasikan tim yang beranggotakan 9 orang pada bidang pengembangan sumber daya mahasiswa.",
    },
    {
      position: "Ketua",
      organization: "HIMATIF",
      period: "2025 - 2026",
      description:
        "Memimpin organisasi mahasiswa dalam menjalankan program kerja, mengoordinasikan pengurus, serta mengembangkan kegiatan yang mendukung peningkatan kemampuan dan kontribusi mahasiswa Teknik Informatika.",
      links: [
        {
          label: "Lihat dokumentasi",
          url: "https://www.instagram.com/p/DUgoAHRklRD/",
        },
      ],
    },
    {
      position: "Pengembangan Website HIMATIF",
      organization: "HIMATIF",
      period: "2026",
      description:
        "Mengembangkan website organisasi menggunakan teknologi web modern untuk menyediakan informasi dan kebutuhan digital organisasi.",
      links: [
        {
          label: "GitHub",
          url: "https://github.com/himatifuninus/profile-HIMATIF",
        },
      ],
    },
    {
      position: "Sekretaris",
      organization: "UKM BIAS Nusantara",
      period: "2025 - 2026",
      description:
        "Bertanggung jawab dalam pengelolaan administrasi organisasi, penyusunan dokumen, pencatatan kegiatan, serta membantu koordinasi dan pelaksanaan berbagai program kerja UKM BIAS Nusantara.",
      links: [
        {
          label: "Lihat dokumentasi",
          url: "https://www.instagram.com/p/DXO_ZYlE-B2/?img_index=2",
        },
      ],
    },
    {
      position: "Mentor LDKM",
      organization: "Fakultas Teknik",
      // period: "20xx",  <- isi tahunnya kalau mau ditampilkan
      description:
        "Membimbing 8 peserta sebagai mentor pada kegiatan LDKM Fakultas Teknik.",
    },
    {
      position: "Mentor PKKMB",
      organization: "Universitas Islam Nusantara",
      // period: "20xx",  <- isi tahunnya kalau mau ditampilkan
      description:
        "Membimbing 20 peserta sebagai mentor pada kegiatan PKKMB tingkat universitas.",
    },
  ];

  return (
    <section
      id="experience"
      className="relative isolate min-h-[80vh] overflow-hidden bg-surface/40 px-5 py-20 sm:px-6 sm:py-24 md:px-12 lg:px-24"
    >
      {/* Angka dekoratif */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 top-6 -z-10 select-none font-display text-[10rem] font-bold leading-none text-accent/10 sm:text-[16rem]"
      >
        05
      </span>

      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-accent sm:text-sm">
            <span className="h-px w-8 bg-accent" />
            Pengalaman
          </p>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="mb-10 mt-4 text-4xl font-semibold tracking-tight text-ink sm:text-5xl md:mb-14 md:text-6xl">
            My <span className="text-accent">Experience</span>
          </h2>
        </Reveal>

        <div className="border-b border-line">
          {experiences.map((experience, index) => (
            <Reveal key={experience.position} delay={(index % 3) * 100}>
              <div className="group grid gap-3 border-t border-line py-7 transition-colors md:-mx-4 md:px-4 duration-300 hover:bg-bg/70 md:grid-cols-[14rem_1fr] md:gap-8 md:py-8">
                {/* Periode dan organisasi */}
                <div>
                  {experience.period && (
                    <p className="font-display text-xl font-semibold text-accent sm:text-2xl">
                      {experience.period}
                    </p>
                  )}
                  <p className="mt-1 text-sm font-medium text-ink/70 sm:text-base">
                    {experience.organization}
                  </p>
                </div>

                {/* Isi */}
                <div>
                  <h3 className="text-xl font-semibold leading-snug text-ink transition-colors duration-300 group-hover:text-accent sm:text-2xl">
                    {experience.position}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-ink/75 sm:text-base sm:leading-8">
                    {experience.description}
                  </p>

                  {experience.links && experience.links.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-3">
                      {experience.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/link inline-flex items-center gap-1.5 rounded-full border border-line bg-bg px-4 py-2 text-sm font-medium text-accent no-underline transition-all duration-300 hover:border-accent hover:bg-accent hover:text-on-accent"
                        >
                          {link.label}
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
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;