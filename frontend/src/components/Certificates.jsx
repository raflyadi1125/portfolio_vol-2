import { useCallback, useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";

function Certificates() {
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [progress, setProgress] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const trackRef = useRef(null);
  const drag = useRef({ active: false, startX: 0, startScroll: 0, moved: false });

  const certificates = [
    {
      title: "Informatika Coding Camp season-4",
      issuer: "Himpunan Mahasiswa Teknik Informatika",
      year: "2024/2025",
      image:
        "/certificates/sertifikat mengikuti kegiatan ICC season 4.png",
    },
    {
      title: "Peringkat-2 Kelas XII IPA A",
      issuer: "Madrasah Aliyah Plus Al-Hikam",
      year: "2024",
      image:
        "/certificates/sertifikat mendapatkan rangking 2.png",
    },
    {
      title: "Panitia Ramadhan Berkah Jilid IX",
      issuer: "Senat Fakultas Teknik",
      year: "2025",
      image:
        "/certificates/sertifikat panitia ramadan berkah jilid 9.jpg",
    },
    {
      title: "Kegiatan Mahasiswa Baru (PKKMB)",
      issuer: "Universitas Islam Nusantara",
      year: "2024",
      image:
        "/certificates/sertifikat mengikuti PKKMB.PNG",
    },
    {
      title: "BootCamp Bahasa Pemrograman C++",
      issuer: "Dilesin",
      year: "2024",
      image:
        "/certificates/sertifikat mengikuti bootcamp tentang C++.jpg",
    },
  ];

  /* ---------- Posisi scroll: progres bar + tombol panah ---------- */
  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 1);
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < max - 4);
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [updateScrollState]);

  const scrollByCard = (direction) => {
    const el = trackRef.current;
    if (!el) return;

    const card = el.querySelector("[data-card]");
    const step = card ? card.getBoundingClientRect().width + 20 : 320;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  /* ---------- Drag dengan mouse (di HP cukup swipe) ---------- */
  const onPointerDown = (event) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const el = trackRef.current;
    drag.current = {
      active: true,
      startX: event.clientX,
      startScroll: el.scrollLeft,
      moved: false,
    };
  };

  const onPointerMove = (event) => {
    const state = drag.current;
    if (!state.active) return;

    const delta = event.clientX - state.startX;
    if (Math.abs(delta) > 5) state.moved = true;

    if (state.moved) {
      const el = trackRef.current;
      el.style.scrollSnapType = "none";
      el.style.scrollBehavior = "auto";
      el.scrollLeft = state.startScroll - delta;
    }
  };

  const endDrag = () => {
    const state = drag.current;
    if (!state.active) return;
    state.active = false;

    const el = trackRef.current;
    el.style.scrollSnapType = "";
    el.style.scrollBehavior = "";
    // biarkan flag "moved" hidup sebentar supaya klik setelah drag diabaikan
    setTimeout(() => {
      drag.current.moved = false;
    }, 0);
  };

  const openCertificate = (certificate) => {
    if (drag.current.moved) return;
    setSelectedCertificate(certificate);
  };

  /* ---------- Modal: Esc untuk menutup + kunci scroll halaman ---------- */
  useEffect(() => {
    if (!selectedCertificate) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") setSelectedCertificate(null);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedCertificate]);

  const arrowClass =
    "grid h-11 w-11 place-items-center rounded-full border border-line bg-surface/70 text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-on-accent disabled:pointer-events-none disabled:opacity-30";

  return (
    <>
      <section
        id="certificates"
        className="relative isolate min-h-[80vh] overflow-hidden bg-bg px-5 py-20 sm:px-6 sm:py-24 md:px-12 lg:px-24"
      >
        {/* Angka dekoratif */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 top-6 -z-10 select-none font-display text-[10rem] font-bold leading-none text-accent/10 sm:text-[16rem]"
        >
          06
        </span>

        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-6 md:mb-12">
            <div>
              <Reveal>
                <p className="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-accent sm:text-sm">
                  <span className="h-px w-8 bg-accent" />
                  Sertifikasi
                </p>
              </Reveal>

              <Reveal delay={100}>
                <h2 className="mt-4 text-4xl font-semibold tracking-tight text-ink sm:text-5xl md:text-6xl">
                  Certificates<span className="text-accent">.</span>
                </h2>
              </Reveal>
            </div>

            {/* Tombol panah */}
            <Reveal delay={200} className="hidden gap-3 sm:flex">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                disabled={!canPrev}
                aria-label="Sertifikat sebelumnya"
                className={arrowClass}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="h-5 w-5"
                >
                  <path d="M19 12H5M11 6l-6 6 6 6" />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => scrollByCard(1)}
                disabled={!canNext}
                aria-label="Sertifikat berikutnya"
                className={arrowClass}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="h-5 w-5"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
            </Reveal>
          </div>

          {/* Baris sertifikat yang bisa di-scroll */}
          <Reveal delay={150}>
            <div
              ref={trackRef}
              onScroll={updateScrollState}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={endDrag}
              onPointerLeave={endDrag}
              onPointerCancel={endDrag}
              role="region"
              aria-label="Daftar sertifikat, geser ke samping untuk melihat lainnya"
              className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-5 pb-6 pt-2 [scrollbar-width:none] sm:-mx-6 sm:px-6 md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden"
              style={{ scrollPaddingInline: "1.25rem" }}
            >
              {certificates.map((certificate, index) => (
                <article
                  key={certificate.title}
                  data-card
                  className="group w-[80vw] max-w-[22rem] shrink-0 snap-start overflow-hidden rounded-2xl border border-line bg-surface/50 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-xl hover:shadow-accent/10 sm:w-[22rem]"
                >
                  {/* Foto sertifikat */}
                  <button
                    type="button"
                    onClick={() => openCertificate(certificate)}
                    className="relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden border-0 bg-surface p-0"
                    aria-label={`Perbesar sertifikat ${certificate.title}`}
                  >
                    <img
                      src={certificate.image}
                      alt={certificate.title}
                      draggable="false"
                      loading="lazy"
                      className="h-full w-full select-none object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                    />

                    <span className="absolute right-3 top-3 rounded-full bg-bg/90 px-3 py-1 font-display text-sm font-semibold text-accent backdrop-blur">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {/* Ikon zoom saat hover */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 grid place-items-center bg-ink/0 opacity-0 transition-all duration-300 group-hover:bg-ink/25 group-hover:opacity-100"
                    >
                      <span className="grid h-12 w-12 place-items-center rounded-full bg-bg text-accent shadow-lg">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-5 w-5"
                        >
                          <circle cx="11" cy="11" r="7" />
                          <path d="M21 21l-4.3-4.3M11 8v6M8 11h6" />
                        </svg>
                      </span>
                    </span>
                  </button>

                  {/* Informasi sertifikat */}
                  <div className="p-5 sm:p-6">
                    <span className="inline-flex rounded-full border border-line bg-bg px-3 py-1 text-xs font-semibold text-accent">
                      {certificate.year}
                    </span>

                    <h3 className="mt-3 text-lg font-semibold leading-snug text-ink sm:text-xl">
                      {certificate.title}
                    </h3>

                    <p className="mt-2 text-sm text-ink/70 sm:text-base">
                      {certificate.issuer}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>

          {/* Progres scroll */}
          <div className="mt-2 flex items-center gap-4">
            <div
              aria-hidden="true"
              className="h-1 flex-1 overflow-hidden rounded-full bg-line"
            >
              <div
                className="h-full origin-left rounded-full bg-accent transition-transform duration-150"
                style={{ transform: `scaleX(${Math.max(progress, 0.08)})` }}
              />
            </div>

            <span className="shrink-0 text-xs font-medium text-muted sm:hidden">
              Geser →
            </span>
          </div>
        </div>
      </section>

      {/* Modal foto sertifikat */}
      {selectedCertificate && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedCertificate.title}
          className="fixed inset-0 z-[9999] flex animate-fade-up items-center justify-center bg-black/85 px-4 py-6 backdrop-blur-sm sm:px-6 sm:py-10"
          onClick={() => setSelectedCertificate(null)}
        >
          {/* Tombol close */}
          <button
            type="button"
            onClick={() => setSelectedCertificate(null)}
            className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-bg text-ink transition-all duration-200 hover:bg-accent hover:text-on-accent sm:right-5 sm:top-5"
            aria-label="Tutup"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="h-5 w-5"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>

          {/* Foto besar */}
          <div
            className="relative flex max-h-full w-full max-w-5xl flex-col items-center"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={selectedCertificate.image}
              alt={selectedCertificate.title}
              className="h-auto max-h-[80vh] w-auto max-w-[90vw] rounded-xl object-contain shadow-2xl"
            />

            <p className="mt-4 max-w-full px-10 text-center font-display text-base font-semibold text-white sm:px-0 sm:text-lg">
              {selectedCertificate.title}
            </p>
            <p className="mt-1 text-center text-xs text-white/70 sm:text-sm">
              {selectedCertificate.issuer} · {selectedCertificate.year}
            </p>
          </div>
        </div>
      )}
    </>
  );
}

export default Certificates;