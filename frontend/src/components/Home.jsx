import { useEffect, useRef } from "react";

// Bintang utama Sagitarius, posisi relatif (0 sampai 1) mengikuti bentuk di langit
const SAGITARIUS = [
  [1, 0.56], // 0 Alnasl
  [0.75, 0.49], // 1 Kaus Media
  [0.71, 1], // 2 Kaus Australis
  [0.64, 0], // 3 Kaus Borealis
  [0.35, 0.18], // 4 Phi
  [0.2, 0.1], // 5 Nunki
  [0, 0.26], // 6 Tau
  [0.08, 0.5], // 7 Ascella
];
const GARIS = [[0, 1], [0, 2], [1, 2], [1, 3], [1, 4], [3, 4], [4, 5], [5, 6], [6, 7], [7, 4], [7, 2]];

// Bintang latar, acak tetapi dibuat sekali saja
const LATAR = Array.from({ length: 110 }, () => ({
  x: Math.random() - 0.5,
  y: Math.random() - 0.5,
  depth: 0.3 + Math.random(),
  fase: Math.random() * Math.PI * 2,
}));

const batas = (n) => Math.min(1, Math.max(0, n));
// Awal dan akhir gerakan dibuat lembut
const lembut = (n) => {
  const x = batas(n);
  return x * x * x * (x * (x * 6 - 15) + 10);
};

function gambarLangit(ctx, w, h, p, waktu) {
  const warna = getComputedStyle(document.documentElement);
  const aksen = warna.getPropertyValue("--c-star").trim();
  const pudar = 1 - batas((p - 0.35) * 3);
  const titik = (x, y, r, alpha) => {
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  };
  const garis = (a, b, alpha) => {
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.moveTo(...a);
    ctx.lineTo(...b);
    ctx.stroke();
  };

  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = ctx.strokeStyle = aksen;
  ctx.lineWidth = 1;

  // Jaringan latar: titik yang berdekatan saling terhubung
  const titikLatar = LATAR.map((s) => {
    const zoom = 1 + p * s.depth * 3;
    return [w / 2 + s.x * w * zoom, h / 2 + s.y * h * zoom, s];
  });
  titikLatar.forEach(([x, y, s], i) => {
    titik(x, y, s.depth * 1.6, (0.35 + 0.35 * Math.sin(waktu / 700 + s.fase)) * pudar);
    for (const [x2, y2] of titikLatar.slice(i + 1)) {
      const jarak = Math.hypot(x - x2, y - y2);
      if (jarak < 90) garis([x, y], [x2, y2], (1 - jarak / 90) * 0.25 * pudar);
    }
  });

  // Sagitarius di atas nama, membesar saat di-scroll
  const lebar = Math.min(w * 0.7, h * 0.5);
  const tinggi = lebar * 0.6;
  const t = lembut(p / 0.65);
  const zoom = 40 ** t;
  // Kamera menuju satu bintang (Kaus Borealis) sampai bintang itu memenuhi layar
  const awal = SAGITARIUS.map(([x, y]) => [w / 2 + (x - 0.5) * lebar, h * 0.32 + (y - 0.5) * tinggi]);
  const [fx, fy] = awal[3];
  const bintang = awal.map(([x, y]) => [
    fx + (w / 2 - fx) * t + (x - fx) * zoom,
    fy + (h / 2 - fy) * t + (y - fy) * zoom,
  ]);

  ctx.lineWidth = 1.5;
  GARIS.forEach(([a, b]) => garis(bintang[a], bintang[b], 0.7 * pudar));
  ctx.shadowColor = aksen;
  ctx.shadowBlur = zoom < 8 ? 18 : 0;
  bintang.forEach(([x, y], i) => {
    const fokus = i === 3;
    titik(x, y, (4.5 + Math.sin(waktu / 500 + i)) * (fokus ? Math.sqrt(zoom) : 1), fokus ? 1 : pudar);
  });
  ctx.shadowBlur = 0;

  // Cahaya bintang menyebar lembut, lalu menyatu dengan warna latar About
  const radius = Math.hypot(w, h) * lembut((p - 0.1) / 0.45) * 1.4;
  if (radius > 1) {
    const [x, y] = bintang[3];
    const cahaya = ctx.createRadialGradient(x, y, 0, x, y, radius);
    cahaya.addColorStop(0, aksen);
    cahaya.addColorStop(0.45, `${aksen}cc`);
    cahaya.addColorStop(1, `${aksen}00`);
    ctx.globalAlpha = 1;
    ctx.fillStyle = cahaya;
    ctx.fillRect(0, 0, w, h);
  }
  ctx.globalAlpha = lembut((p - 0.42) / 0.2);
  ctx.fillStyle = warna.getPropertyValue("--c-bg").trim();
  ctx.fillRect(0, 0, w, h);
}

function Home() {
  const section = useRef(null);
  const canvas = useRef(null);
  const teks = useRef(null);

  useEffect(() => {
    const ctx = canvas.current.getContext("2d");
    const diam = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame;
    let p = 0;

    const loop = (waktu = 0) => {
      const { clientWidth: w, clientHeight: h } = canvas.current;
      const rasio = window.devicePixelRatio || 1;
      if (canvas.current.width !== Math.round(w * rasio) || canvas.current.height !== Math.round(h * rasio)) {
        canvas.current.width = w * rasio;
        canvas.current.height = h * rasio;
      }
      ctx.setTransform(rasio, 0, 0, rasio, 0, 0);

      const { top, height } = section.current.getBoundingClientRect();
      const target = batas(-top / (height - window.innerHeight));
      p += (target - p) * (diam ? 1 : 0.18);

      gambarLangit(ctx, w, h, p, diam ? 0 : waktu);

      // Tahan About di tempat supaya muncul dari layar terang, bukan naik dari bawah
      const about = section.current.nextElementSibling;
      if (about) {
        const sisa = top + height - window.innerHeight;
        const tahan = !diam && target > 0.6 && sisa > 0;
        about.style.position = "relative";
        about.style.zIndex = 10;
        about.style.transform = tahan ? `translateY(${-sisa}px)` : "";
        about.style.opacity = diam ? 1 : lembut((p - 0.58) / 0.14);
        about.style.setProperty("--masuk", diam ? 1 : batas((p - 0.62) / 0.3));
      }
      teks.current.style.opacity = 1 - batas(p * 1.8);
      teks.current.style.transform = `translateY(${-p * 120}px)`;
      frame = requestAnimationFrame(loop);
    };

    loop();
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section id="home" ref={section} className="-mb-[100vh] h-[240vh] bg-bg">
      <div className="sticky top-0 h-screen overflow-hidden bg-[linear-gradient(var(--c-sky-1),var(--c-sky-2)_70%,var(--c-sky-3))]">
        <canvas ref={canvas} aria-label="Rasi bintang Sagitarius" role="img" className="absolute inset-0 h-full w-full" />

        <div ref={teks} className="absolute inset-x-0 top-[55%] px-5 text-center">
          <h1 className="text-4xl font-bold text-ink sm:text-6xl md:text-7xl">
            Adi Muchamad <span className="text-accent">Rafly</span>
          </h1>
          <p className="mt-4 text-ink/70">Informatics Engineering Student</p>
          <p className="mt-10 animate-bounce text-sm text-ink/60">Scroll ke bawah ↓</p>
        </div>
      </div>
    </section>
  );
}

export default Home;