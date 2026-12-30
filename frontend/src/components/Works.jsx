import { useEffect, useRef, useState } from "react";
import Projects, { projects } from "./Projects";
import Certificates, { certificates } from "./Certificates";
import Skills, { skillCount } from "./Skills";

const tabs = [
  { id: "projects", label: "Projects", count: projects.length, Content: Projects },
  { id: "certificates", label: "Certificates", count: certificates.length, Content: Certificates },
  { id: "skills", label: "My Skills", count: skillCount, Content: Skills },
];

// Judul besar yang di-zoom saat scroll, masuk ke huruf T
function ZoomTitle() {
  const section = useRef(null);
  const title = useRef(null);
  const target = useRef(null);
  const cover = useRef(null);

  useEffect(() => {
    let frame;
    let p = 0;
    const loop = () => {
      const { top, height } = section.current.getBoundingClientRect();
      const goal = Math.min(1, Math.max(0, -top / (height - window.innerHeight)));
      p += (goal - p) * 0.12;

      const h = title.current;
      const letter = target.current;
      const x = letter.offsetLeft + letter.offsetWidth / 2;
      const y = letter.offsetTop + letter.offsetHeight * 0.6;
      const t = Math.min(1, Math.max(0, (p - 0.15) / 0.75));

      h.style.transformOrigin = `${x}px ${y}px`;
      h.style.transform = `translate(${(h.offsetWidth / 2 - x) * t}px, ${(h.offsetHeight / 2 - y) * t}px) scale(${150 ** t})`;
      cover.current.style.opacity = Math.min(1, Math.max(0, (p - 0.85) * 8));
      frame = requestAnimationFrame(loop);
    };
    loop();
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div id="portfolio" ref={section} className="h-[250vh] bg-[#030a1a]">
      <div className="sticky top-0 grid h-screen place-items-center overflow-hidden">
        <h2 ref={title} className="relative whitespace-nowrap font-sans text-[13vw] font-black leading-none text-white">
          POR<span ref={target}>T</span>OFOLIO
        </h2>
        <div ref={cover} className="pointer-events-none absolute inset-0 bg-bg opacity-0" />
      </div>
    </div>
  );
}

// Garis kontur samar di latar
const contour = {
  backgroundImage: "repeating-radial-gradient(ellipse 70% 45% at 15% 20%, transparent 0 46px, rgba(128,140,160,.12) 47px 48px)",
};

const arrow = "h-11 w-11 rounded-full bg-accent text-xl text-on-accent";

function Works() {
  const [activeId, setActiveId] = useState(tabs[0].id);
  const section = useRef(null);
  const track = useRef(null);
  const { Content } = tabs.find((tab) => tab.id === activeId);

  const openFolder = (id) => {
    setActiveId(id);
    section.current.scrollIntoView({ behavior: "smooth" });
  };

  const slide = (direction) =>
    track.current.scrollBy({ left: direction * 308, behavior: "smooth" });

  return (
    <>
      {/* Folder, menyambung dari bagian About yang gelap */}
      <div className="flex flex-wrap justify-center gap-8 bg-[#030a1a] px-5 py-20">
        {tabs.map(({ id, label, count }) => (
          <button key={id} type="button" onClick={() => openFolder(id)} className="group relative h-40 w-56 text-left text-white">
            <span className="absolute left-0 top-0 h-8 w-24 rounded-t-xl bg-slate-600" />
            <span className="absolute inset-x-0 bottom-0 top-5 rounded-xl rounded-tl-none bg-slate-600" />
            <span className="absolute inset-x-6 top-8 h-20 -rotate-3 rounded-md bg-white transition-transform duration-300 group-hover:-translate-y-8 group-hover:-rotate-6" />
            <span className="absolute inset-x-0 bottom-0 h-24 rounded-xl border border-white/15 bg-slate-800/95 p-4">
              <span className="block text-2xl font-bold">{count}</span>
              {label}
            </span>
          </button>
        ))}
      </div>

      <ZoomTitle />

      <section ref={section} className="bg-bg px-5 py-24 sm:px-10" style={contour}>
        <h2 className="text-center text-4xl font-bold text-ink sm:text-5xl">Portfolio</h2>

        <div className="mx-auto mt-8 flex w-fit gap-1 rounded-2xl border border-line bg-surface p-1.5">
          {tabs.map(({ id, label }) => (
            <button key={id} type="button" onClick={() => setActiveId(id)} aria-pressed={id === activeId}
              className={`rounded-xl px-3 py-2 text-sm font-semibold transition-colors sm:px-8 ${
                id === activeId ? "bg-accent text-on-accent" : "text-ink/70"
              }`}>
              {label}
            </button>
          ))}
        </div>

        <div ref={track} key={activeId} className="animate-fade-up mx-auto mt-10 flex max-w-6xl snap-x gap-5 overflow-x-auto pb-4">
          <Content />
        </div>

        <div className="mt-4 flex justify-center gap-3">
          <button type="button" onClick={() => slide(-1)} aria-label="Sebelumnya" className={arrow}>‹</button>
          <button type="button" onClick={() => slide(1)} aria-label="Berikutnya" className={arrow}>›</button>
        </div>
      </section>
    </>
  );
}

export default Works;