import { useEffect, useRef } from "react";

const FOTO = "/profile/Foto_Ketua_Adi-Mr.png";
const TENGKORAK = "/tengkorak.jpg";

// Foto yang menampilkan tengkorak di sekitar kursor
function FotoRontgen() {
  const ref = useRef(null);
  const target = useRef({ x: 0, y: 0, r: 0 });

  useEffect(() => {
    const now = { x: 0, y: 0, r: 0 };
    let frame;
    const loop = () => {
      for (const k in now) now[k] += (target.current[k] - now[k]) * 0.15;
      const el = ref.current;
      el.style.setProperty("--x", `${now.x}px`);
      el.style.setProperty("--y", `${now.y}px`);
      el.style.setProperty("--r", `${now.r}px`);
      frame = requestAnimationFrame(loop);
    };
    loop();
    return () => cancelAnimationFrame(frame);
  }, []);

  const gerak = (e) => {
    const b = ref.current.getBoundingClientRect();
    target.current = { x: e.clientX - b.left, y: e.clientY - b.top, r: 110 };
  };
  const keluar = () => {
    target.current = { ...target.current, r: 0 };
  };

  // Tengkorak dipotong mengikuti bentuk foto asli
  const bentuk = `url("${FOTO}")`;
  const lingkaran =
    "radial-gradient(circle var(--r) at var(--x) var(--y), black 60%, transparent 100%)";

  return (
    <div
      ref={ref}
      onPointerMove={gerak}
      onPointerDown={gerak}
      onPointerLeave={keluar}
      onPointerCancel={keluar}
      className="relative mx-auto h-[60vh] w-full [mask-image:linear-gradient(black_75%,transparent)]"
      style={{ "--x": "0px", "--y": "0px", "--r": "0px" }}
    >
      <img
        src={FOTO}
        alt="Adi Muchamad Rafly"
        className="absolute inset-0 h-full w-full object-contain object-bottom"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          maskImage: bentuk,
          WebkitMaskImage: bentuk,
          maskSize: "contain",
          WebkitMaskSize: "contain",
          maskPosition: "bottom",
          WebkitMaskPosition: "bottom",
          maskRepeat: "no-repeat",
          WebkitMaskRepeat: "no-repeat",
        }}
      >
        <img
          src={TENGKORAK}
          alt=""
          onError={(e) => (e.currentTarget.style.display = "none")}
          className="h-full w-full object-contain object-bottom"
          style={{ maskImage: lingkaran, WebkitMaskImage: lingkaran }}
        />
      </div>
    </div>
  );
}

const tombol =
  "inline-block rounded-full bg-accent px-6 py-3 text-sm font-semibold text-on-accent no-underline transition-transform hover:-translate-y-1";

// Urutan muncul mengikuti scroll: judul (0), foto (1), teks (2)
const muncul = (urutan) => {
  const nilai = `clamp(0, calc(var(--masuk, 1) * 2 - ${urutan * 0.5}), 1)`;
  return { opacity: nilai, scale: `calc(0.92 + ${nilai} * 0.08)` };
};

function About() {
  return (
    <section className="flex flex-col bg-gradient-to-b from-bg from-50% to-accent/20 px-5 pb-16 pt-24 text-ink sm:px-10">
      <div style={muncul(0)}>
        <h2 className="text-center text-4xl font-bold text-ink sm:text-6xl">About Me</h2>
      </div>

      <div className="mx-auto mt-10 grid w-full max-w-6xl items-end gap-8 text-center lg:grid-cols-3 lg:text-left">
        <div className="lg:self-center" style={muncul(2)}>
          <h3 className="text-4xl font-extrabold leading-tight text-ink sm:text-5xl">
            <span className="text-accent">Hi, I&rsquo;m</span>
            <br />
            Adi Muchamad Rafly
          </h3>
          <a
            href="/curriculum_vitae/CV_Adi_Muchamad_Rafly_ATS.pdf"
            download
            className={`${tombol} mt-6`}
          >
            Download CV
          </a>
        </div>

        <div className="order-last lg:order-none" style={muncul(1)}>
          <FotoRontgen />
        </div>

        <div className="lg:self-center" style={muncul(2)}>
          <p className="leading-8 text-ink/75">
            Saya mahasiswa Teknik Informatika yang memiliki minat pada
            pengembangan website, khususnya frontend. Saya juga aktif dalam
            organisasi mahasiswa yang mengasah komunikasi, kerja sama tim, dan
            kepemimpinan.
          </p>
          <a href="#projects" className={`${tombol} mt-6`}>
            Lihat Project
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;