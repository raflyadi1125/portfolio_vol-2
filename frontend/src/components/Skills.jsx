import Reveal from "./Reveal";

function Skills() {
  const skillCategories = [
    {
      title: "Frontend",
      span: "lg:col-span-2",
      icon: <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" />,
      skills: [
        {
          name: "HTML",
          url: "https://developer.mozilla.org/en-US/docs/Web/HTML",
        },
        {
          name: "CSS",
          url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
        },
        {
          name: "JavaScript",
          url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
        },
        {
          name: "React",
          url: "https://react.dev/",
        },
        {
          name: "Tailwind CSS",
          url: "https://tailwindcss.com/",
        },
        {
          name: "Bootstrap",
          url: "https://getbootstrap.com/",
        },
      ],
    },
    {
      title: "Backend",
      span: "",
      icon: (
        <>
          <rect x="2" y="3" width="20" height="8" rx="2" />
          <rect x="2" y="13" width="20" height="8" rx="2" />
          <path d="M6 7h.01M6 17h.01" />
        </>
      ),
      skills: [
        {
          name: "Node.js",
          url: "https://nodejs.org/",
        },
        {
          name: "Express.js",
          url: "https://expressjs.com/",
        },
      ],
    },
    {
      title: "Database",
      span: "",
      icon: (
        <>
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        </>
      ),
      skills: [
        {
          name: "MySQL",
          url: "https://www.mysql.com/",
        },
        {
          name: "PostgreSQL",
          url: "https://www.postgresql.org/",
        },
        {
          name: "Prisma",
          url: "https://www.prisma.io/",
        },
      ],
    },
    {
      title: "Tools",
      span: "lg:col-span-2",
      icon: (
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      ),
      skills: [
        {
          name: "Git",
          url: "https://git-scm.com/",
        },
        {
          name: "GitHub",
          url: "https://github.com/",
        },
        {
          name: "VS Code",
          url: "https://code.visualstudio.com/",
        },
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="relative isolate min-h-[80vh] overflow-hidden bg-surface/40 px-5 py-20 sm:px-6 sm:py-24 md:px-12 lg:px-24"
    >
      {/* Angka dekoratif */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 top-6 -z-10 select-none font-display text-[10rem] font-bold leading-none text-accent/10 sm:text-[16rem]"
      >
        03
      </span>

      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-accent sm:text-sm">
            <span className="h-px w-8 bg-accent" />
            Kemampuan
          </p>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="mb-10 mt-4 text-4xl font-semibold tracking-tight text-ink sm:text-5xl md:mb-14 md:text-6xl">
            My <span className="text-accent">Skills</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => (
            <Reveal
              key={category.title}
              delay={index * 100}
              className={category.span}
            >
              <div className="group h-full rounded-2xl border border-line bg-bg p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-lg hover:shadow-accent/10 sm:p-6 md:p-7">
                <div className="mb-5 flex items-center justify-between gap-3 sm:mb-6">
                  <div className="flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-accent/15 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-on-accent">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="h-5 w-5"
                      >
                        {category.icon}
                      </svg>
                    </span>

                    <h3 className="text-xl font-semibold text-ink sm:text-2xl">
                      {category.title}
                    </h3>
                  </div>

                  <span className="text-xs font-medium text-muted sm:text-sm">
                    {category.skills.length} skills
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <a
                      href={skill.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-line bg-surface/60 px-3.5 py-2 text-xs font-medium text-ink/80 no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-on-accent sm:px-4 sm:text-sm"
                      key={skill.name}
                    >
                      {skill.name}
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;