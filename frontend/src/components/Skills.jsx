const categories = [
  { title: "Frontend", skills: [
    ["HTML", "https://developer.mozilla.org/en-US/docs/Web/HTML"],
    ["CSS", "https://developer.mozilla.org/en-US/docs/Web/CSS"],
    ["JavaScript", "https://developer.mozilla.org/en-US/docs/Web/JavaScript"],
    ["React", "https://react.dev/"],
    ["Tailwind CSS", "https://tailwindcss.com/"],
    ["Bootstrap", "https://getbootstrap.com/"],
  ] },
  { title: "Backend", skills: [
    ["Node.js", "https://nodejs.org/"],
    ["Express.js", "https://expressjs.com/"],
  ] },
  { title: "Database", skills: [
    ["MySQL", "https://www.mysql.com/"],
    ["PostgreSQL", "https://www.postgresql.org/"],
    ["Prisma", "https://www.prisma.io/"],
  ] },
  { title: "Tools", skills: [
    ["Git", "https://git-scm.com/"],
    ["GitHub", "https://github.com/"],
    ["VS Code", "https://code.visualstudio.com/"],
  ] },
];

export const skillCount = categories.reduce((total, { skills }) => total + skills.length, 0);

function Skills() {
  return categories.map(({ title, skills }) => (
    <article key={title} className="w-72 shrink-0 snap-start rounded-2xl border border-line bg-surface/60 p-5">
      <h3 className="text-xl font-semibold text-ink">{title}</h3>
      <p className="mb-4 text-sm text-ink/60">{skills.length} skills</p>
      <div className="flex flex-wrap gap-2">
        {skills.map(([name, url]) => (
          <a key={name} href={url} target="_blank" rel="noreferrer"
            className="rounded-full border border-line bg-bg px-3.5 py-2 text-sm text-ink no-underline transition-colors hover:bg-accent hover:text-on-accent">
            {name}
          </a>
        ))}
      </div>
    </article>
  ));
}

export default Skills;