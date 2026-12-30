import { useEffect, useRef, useState } from "react";

// Foto Anda (tampak belakang/depan, latar transparan) di public/saya.png.
// Kalau belum ada, dipakai siluet bawaan.
const FOTO = "/saya.png";

const css = `
.hx{--p:0;height:170vh;color:#fff}
.hx-stage{position:sticky;top:0;height:100vh;height:100dvh;overflow:hidden}
.hx-l{position:absolute;inset:0;width:100%;height:100%;will-change:transform,opacity}
.hx-sky{background:linear-gradient(var(--c-sky-1),var(--c-sky-2) 55%,var(--c-sky-3))}
.hx-far{filter:brightness(var(--scene-light))}
.hx-title,.hx-hint{text-shadow:0 2px 16px rgba(26,18,12,.6)}
.hx-far{transform:translateY(calc(var(--p)*-6vh)) scale(calc(1.12 - var(--p)*.12))}
.hx-title{position:absolute;inset-inline:0;top:22%;text-align:center;font-weight:800;line-height:1.05;
  font-size:clamp(2.2rem,8vw,7rem);text-shadow:0 8px 40px rgba(0,0,0,.35);
  opacity:clamp(0,calc((var(--p) - .1)*4),1);
  transform:translateY(calc((1 - clamp(0,calc((var(--p) - .1)*1.8),1))*35vh))}
.hx-me{position:absolute;left:50%;bottom:0;height:68%;transform-origin:bottom;
  transform:translateX(-50%) scale(calc(1 - var(--p)*.12))}
.hx-leftwrap{transform:translateX(calc(var(--p)*-110%)) scale(calc(1 + var(--p)*.6))}
.hx-rightwrap{transform:translateX(calc(var(--p)*110%)) scale(calc(1 + var(--p)*.6))}
.hx-in-l{animation:hx-l 1.8s cubic-bezier(.2,.8,.2,1) both}
.hx-in-r{animation:hx-r 1.8s cubic-bezier(.2,.8,.2,1) both}
@keyframes hx-l{from{transform:translateX(18%) scale(1.3)}}
@keyframes hx-r{from{transform:translateX(-18%) scale(1.3)}}
.hx-hint{position:absolute;bottom:1.5rem;inset-inline:0;text-align:center;font-size:.85rem;
  opacity:calc(1 - var(--p)*8)}
@media (prefers-reduced-motion:reduce){.hx-in-l,.hx-in-r{animation:none}}
`;

// Daun dibuat berulang dari satu bentuk
const LEAVES = [
  [40, 60, 40], [130, 40, 110], [60, 170, -20], [20, 300, 30], [90, 420, -45],
  [30, 530, 10], [150, 560, -70], [240, 590, -95], [210, 20, 140], [10, 180, 70],
];

function Daun({ flip }) {
  return (
    <svg
      viewBox="0 0 400 600"
      preserveAspectRatio="xMinYMid slice"
      className="hx-l"
      style={{ width: "42%", left: flip ? "auto" : 0, right: flip ? 0 : "auto",
        transform: flip ? "scaleX(-1)" : "none" }}
    >
      <path d="M-20 620C40 420 10 250 70-20H-20Z" fill="#04140f" />
      <path d="M20 330Q120 270 190 180M30 90Q120 90 210 40" stroke="#04140f"
        strokeWidth="14" fill="none" />
      {LEAVES.map(([x, y, r], i) => (
        <path key={i} d="M0 0C30-45 90-45 130 0C90 45 30 45 0 0Z"
          fill={i % 2 ? "#0b2e1f" : "#061f17"}
          transform={`translate(${x} ${y}) rotate(${r})`} />
      ))}
    </svg>
  );
}

function Home() {
  const ref = useRef(null);
  const [adaFoto, setAdaFoto] = useState(true);

  useEffect(() => {
    let frame = 0;
    let p = 0;
    const halus = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const loop = () => {
      const el = ref.current;
      if (el) {
        const jarak = el.offsetHeight - window.innerHeight;
        const target = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / jarak));
        if (Math.abs(target - p) > 0.0005) {
          p += (target - p) * (halus ? 0.09 : 1);
          el.style.setProperty("--p", p.toFixed(4));
        }
      }
      frame = requestAnimationFrame(loop);
    };
    loop();
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section id="home" ref={ref} className="hx bg-bg">
      <style>{css}</style>
      <div className="hx-stage">
        <div className="hx-l hx-sky" />

        {/* Gunung dan rasi "jaringan" */}
        <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMax slice" className="hx-l hx-far">
          <path d="M90 130L210 70L330 150L450 90M840 110L960 60L1070 160L1150 90"
            stroke="#bfe9ff" strokeWidth="1.5" fill="none" opacity=".5" />
          {[[90,130],[210,70],[330,150],[450,90],[840,110],[960,60],[1070,160],[1150,90]].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="4" fill="#e6f7ff" />
          ))}
          <path d="M0 520L220 360L330 430L560 230L640 270L720 250L960 450L1070 380L1200 470V700H0Z" fill="#5d7f9c" />
          <path d="M560 230L640 270L720 250L800 318L730 305L690 345L635 300L560 340L510 274Z" fill="#e8f1f7" />
          <path d="M0 590L260 480L470 560L740 440L980 570L1200 500V700H0Z" fill="#17334a" />
        </svg>

        <h1 className="hx-title">
          WELCOME TO MY<br />PORTFOLIO
        </h1>

        {adaFoto ? (
          <img src={FOTO} alt="Adi Muchamad Rafly" className="hx-me" onError={() => setAdaFoto(false)} />
        ) : (
          <svg viewBox="0 0 200 420" className="hx-me" role="img" aria-label="Siluet orang membawa laptop">
            <circle cx="100" cy="55" r="38" fill="#0a1628" />
            <path d="M45 120Q100 85 155 120L172 260L148 265L138 180V270L132 420H108L100 300L92 420H68L62 270V180L52 265L28 260Z" fill="#0f2038" />
            <rect x="125" y="225" width="70" height="48" rx="5" fill="#1d3b63" transform="rotate(-8 160 249)" />
            <text x="145" y="255" fontSize="18" fill="#7dd3fc" fontFamily="monospace">{"</>"}</text>
          </svg>
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent from-60% to-bg" />
        <div className="hx-l hx-leftwrap"><div className="hx-l hx-in-l"><Daun /></div></div>
        <div className="hx-l hx-rightwrap"><div className="hx-l hx-in-r"><Daun flip /></div></div>

        <p className="hx-hint">Scroll ke bawah</p>

      </div>
    </section>
  );
}

export default Home;