import { useCallback, useEffect, useRef, useState } from "react";
import { projects } from "./Projects";
import { certificates } from "./Certificates";
import { categories } from "./Skills";

const chip = "rounded-full border border-line px-2 py-1 text-xs text-ink no-underline hover:bg-accent hover:text-on-accent";
const button = "text-sm font-semibold text-accent no-underline";

const tabs = [
  { id: "projects", label: "Projects", cards: projects.map(({ title, text, repo }) => ({
    title, text,
    action: () => <a href={`https://github.com/${repo}`} target="_blank" rel="noreferrer" className={button}>GitHub ↗</a>,
  })) },
  { id: "certificates", label: "Certificates", cards: certificates.map(({ title, issuer, year, image }) => ({
    title, image, text: `${issuer} · ${year}`,
    action: (zoom) => <button type="button" onClick={() => zoom(image)} className={button}>Perbesar ↗</button>,
  })) },
  { id: "skills", label: "My Skills", cards: categories.map(({ title, skills }) => ({
    title, text: `${skills.length} skills`,
    action: () => (
      <div className="flex flex-wrap gap-1">
        {skills.map(([name, url]) => <a key={name} href={url} target="_blank" rel="noreferrer" className={chip}>{name}</a>)}
      </div>
    ),
  })) },
];
tabs.forEach((tab) => {
  tab.count = tab.id === "skills" ? categories.flatMap((c) => c.skills).length : tab.cards.length;
});

// Semua kartu jadi satu deretan: projects, lalu certificates, lalu skills
const allCards = tabs.flatMap((tab) => tab.cards.map((card) => ({ ...card, tabId: tab.id })));
const firstIndex = (id) => allCards.findIndex((card) => card.tabId === id);

// Kartu tersusun melengkung; scroll memindahkan posisinya
function Fan({ cards, areaRef: area, header, onIndex, onZoom }) {
  const items = useRef([]);

  useEffect(() => {
    let frame;
    let position = 0;
    const loop = () => {
      const { top, height } = area.current.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -top / (height - window.innerHeight)));
      position += (progress * (cards.length - 1) - position) * 0.1;
      onIndex(Math.round(position));
      const gap = Math.min(190, window.innerWidth * 0.24);

      items.current.slice(0, cards.length).forEach((el, index) => {
        const offset = index - position;
        const far = Math.abs(offset);
        el.style.transform = `translate(calc(-50% + ${offset * gap}px), ${offset * offset * 22}px) rotate(${offset * 7}deg)`;
        el.style.zIndex = 100 - Math.round(far * 10);
        el.style.opacity = Math.min(1, Math.max(0, 3 - far));
        el.style.pointerEvents = far > 2.5 ? "none" : "auto";
      });
      frame = requestAnimationFrame(loop);
    };
    loop();
    return () => cancelAnimationFrame(frame);
  }, [cards, area, onIndex]);

  return (
    <div ref={area} style={{ height: `${100 + (cards.length - 1) * 30}vh` }}>
      <div className="sticky top-0 h-screen overflow-hidden">
        {header}
        {cards.map(({ title, text, image, action }, index) => (
          <article key={title} ref={(el) => (items.current[index] = el)}
            className="absolute left-1/2 top-[34vh] flex h-[min(23rem,52vh)] w-64 flex-col overflow-hidden rounded-3xl bg-surface shadow-2xl">
            <div className="relative min-h-0 flex-1 bg-gradient-to-br from-slate-900 to-accent">
              {image ? (
                <img src={image} alt={title} className="h-full w-full object-cover" />
              ) : (
                <span className="grid h-full place-items-center font-mono text-5xl text-white/80">{"</>"}</span>
              )}
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-surface to-transparent" />
            </div>
            <div className="space-y-2 p-4">
              <h3 className="text-base font-bold leading-snug text-ink">{title}</h3>
              <p className="line-clamp-2 text-xs text-ink/70">{text}</p>
              {action(onZoom)}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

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
    <div id="portfolio" ref={section} className="h-[250vh] bg-bg">
      <div className="sticky top-0 grid h-screen place-items-center overflow-hidden">
        <h2 ref={title} className="relative whitespace-nowrap font-sans text-[13vw] font-black leading-none text-ink">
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

// Lembaran yang menyembul dari tiap folder
const label = (text) => (
  <span className="grid h-full place-items-start bg-white p-2 font-mono text-xs font-semibold text-slate-800">{text}</span>
);

const previews = {
  projects: ["</> React", "npm run dev", "Website HIMATIF"].map(label),
  certificates: certificates.slice(0, 3).map(({ image }) => (
    <img src={image} alt="" loading="lazy" className="h-full w-full bg-white object-cover" />
  )),
  skills: ["React", "Node.js", "MySQL"].map(label),
};

const sheetPosition = [
  "left-4 -rotate-12 group-hover:-translate-x-4 group-hover:-translate-y-10 group-hover:-rotate-[18deg]",
  "left-12 -top-1 group-hover:-translate-y-14",
  "left-20 rotate-12 group-hover:translate-x-4 group-hover:-translate-y-10 group-hover:rotate-[18deg]",
];

function Folder({ id, name, count, onOpen }) {
  return (
    <button type="button" onClick={() => onOpen(id)}
      className="group relative h-44 w-60 text-left text-white drop-shadow-xl transition-transform duration-300 hover:-translate-y-2">
      <span className="absolute left-0 top-0 h-8 w-24 rounded-t-2xl bg-accent" />
      <span className="absolute inset-x-0 bottom-0 top-5 rounded-2xl rounded-tl-none bg-accent" />
      {previews[id].map((sheet, index) => (
        <span key={index} className={`absolute top-3 h-24 w-32 overflow-hidden rounded-lg shadow-lg transition-all duration-500 ${sheetPosition[index]}`}>
          {sheet}
        </span>
      ))}
      <span className="absolute inset-x-0 bottom-0 flex h-24 items-end justify-between rounded-2xl border border-white/30 bg-slate-900/60 p-4 backdrop-blur-md">
        <span>
          <span className="block text-3xl font-bold">{count}</span>
          {name}
        </span>
        <span className="text-xl transition-transform group-hover:translate-x-1">→</span>
      </span>
    </button>
  );
}

function Works() {
  const [activeId, setActiveId] = useState(tabs[0].id);
  const [zoomed, setZoomed] = useState(null);
  const area = useRef(null);
  const dialog = useRef(null);

  // Menggulir halaman sampai kartu pertama dari tab berada di tengah
  const openTab = (id) => {
    const { top, height } = area.current.getBoundingClientRect();
    const progress = firstIndex(id) / (allCards.length - 1);
    window.scrollTo({ top: window.scrollY + top + progress * (height - window.innerHeight), behavior: "smooth" });
  };

  const followScroll = useCallback((index) => setActiveId(allCards[index].tabId), []);

  const zoom = (image) => {
    setZoomed(image);
    dialog.current.showModal();
  };

  return (
    <>
      <div className="flex flex-wrap justify-center gap-8 bg-gradient-to-b from-accent/20 to-bg px-5 py-24">
        {tabs.map(({ id, label, count }) => (
          <Folder key={id} id={id} name={label} count={count} onOpen={openTab} />
        ))}
      </div>

      <ZoomTitle />

      <section className="bg-bg" style={contour}>
        <Fan cards={allCards} areaRef={area} onIndex={followScroll} onZoom={zoom}
          header={
            <div className="pt-24">
              <h2 className="text-center text-3xl font-bold text-ink sm:text-5xl">Portfolio</h2>
              <div className="relative z-[200] mx-auto mt-4 flex w-fit gap-1 rounded-2xl border border-line bg-surface p-1.5">
                {tabs.map(({ id, label }) => (
                  <button key={id} type="button" onClick={() => openTab(id)} aria-pressed={id === activeId}
                    className={`rounded-xl px-3 py-2 text-sm font-semibold transition-colors sm:px-8 ${
                      id === activeId ? "bg-accent text-on-accent" : "text-ink/70"
                    }`}>
                    {label}
                  </button>
                ))}
              </div>
            </div>
          }
        />
      </section>

      <dialog ref={dialog} onClick={() => dialog.current.close()} className="max-w-[90vw] rounded-2xl bg-transparent p-0 backdrop:bg-black/80">
        {zoomed && <img src={zoomed} alt="Sertifikat" className="max-h-[85vh] rounded-2xl" />}
      </dialog>
    </>
  );
}

export default Works;