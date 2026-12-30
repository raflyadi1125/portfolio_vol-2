import { useEffect, useId, useRef, useState } from "react";

// [jariInti, potongX, potongY, jariPotong, sinar, korona]
const MATAHARI = [5, 30, -6, 7.5, 1, 0];
const GERHANA = [8, 12, 12, 7.2, 0, 1];
const BULAN = [9, 17, 7, 7.5, 0, 0];
const DURASI = 900;

// Dianimasikan lewat JS agar tidak ikut dimatikan CSS saat tema berganti
function IkonTema({ gelap, className = "h-5 w-5" }) {
  const id = useId();
  const tujuan = gelap ? BULAN : MATAHARI;
  const [v, setV] = useState(tujuan);
  const sekarang = useRef(tujuan);

  useEffect(() => {
    const awal = sekarang.current;
    if (awal === tujuan) return undefined;
    const diam = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mulai = performance.now();
    let frame;
    const jalan = (waktu) => {
      const t = diam ? 1 : Math.min(1, Math.max(0, (waktu - mulai) / DURASI));
      // paruh pertama: menuju gerhana, paruh kedua: menuju tujuan
      const [a, b, k] = t < 0.5 ? [awal, GERHANA, t * 2] : [GERHANA, tujuan, t * 2 - 1];
      const e = k * k * (3 - 2 * k);
      sekarang.current = t === 1 ? tujuan : a.map((x, i) => x + (b[i] - x) * e);
      setV(sekarang.current);
      if (t < 1) frame = requestAnimationFrame(jalan);
    };
    frame = requestAnimationFrame(jalan);
    return () => cancelAnimationFrame(frame);
  }, [tujuan]);

  const [r, cx, cy, rp, sinar, korona] = v;

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <mask id={id}>
        <rect width="24" height="24" fill="#fff" />
        <circle cx={cx} cy={cy} r={rp} fill="#000" />
      </mask>
      <circle cx="12" cy="12" r={r} mask={`url(#${id})`} />
      <circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeWidth="1" opacity={korona} />
      <g
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity={sinar}
        transform={`rotate(${(1 - sinar) * 90} 12 12)`}
      >
        <path d="M12 1v2M12 21v2M1 12h2M21 12h2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" />
      </g>
    </svg>
  );
}

export default IkonTema;