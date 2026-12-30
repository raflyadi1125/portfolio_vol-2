import Reveal from "./Reveal";

function Timeline({ title, items }) {
  return (
    <div>
      <h3 className="mb-6 text-2xl font-bold text-ink">{title}</h3>
      <ol className="space-y-6 border-l border-line pl-6">
        {items.map(({ title, subtitle, period, text, links = [] }, index) => (
          <li key={title} className="relative">
            <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-accent" />
            <Reveal delay={(index % 3) * 100}>
              {period && <p className="text-xs text-accent">{period}</p>}
              <h4 className="font-semibold text-ink">{title}</h4>
              <p className="text-sm text-ink/80">{subtitle}</p>
              {text && <p className="mt-2 text-sm leading-6 text-ink/75">{text}</p>}
              {links.map(({ label, url }) => (
                <a key={url} href={url} target="_blank" rel="noreferrer"
                  className="mr-4 mt-2 inline-block text-sm text-accent">
                  {label} ↗
                </a>
              ))}
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default Timeline;