import ScrollReveal from "@/components/scroll-reveal";

export default function Skills() {
  const skillGroups = [
    {
      number: "01",
      title: "AI / Machine Learning",
      description:
        "Exploring the foundations behind intelligent systems and learning how models move from concepts into practical applications.",
      skills: [
        "Python",
        "Machine Learning",
        "Data Analysis",
        "NumPy",
        "Pandas",
        "AI Concepts",
      ],
    },
    {
      number: "02",
      title: "Software Engineering",
      description:
        "Building modern applications while developing stronger foundations in frontend, backend, databases, and system design.",
      skills: [
        "TypeScript",
        "JavaScript",
        "React",
        "Next.js",
        "Node.js",
        "SQL",
      ],
    },
    {
      number: "03",
      title: "Tools & Foundations",
      description:
        "The tools and fundamentals I use to turn ideas into working projects and understand what happens underneath the abstraction.",
      skills: [
        "Git",
        "GitHub",
        "Tailwind CSS",
        "Supabase",
        "PostgreSQL",
        "C++",
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="border-t border-white/10 px-6 py-32 lg:px-8"
    >
      <ScrollReveal>
        <div className="mx-auto max-w-7xl">
          {/* Header */}
          <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-cyan-400">
                04 — Skills
              </p>
            </div>

            <div>
              <h2 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Tools are useful.
                <br />
                <span className="text-zinc-500">
                  Understanding is the goal.
                </span>
              </h2>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
                I&apos;m building a broad technical foundation while gradually
                going deeper into the areas that interest me most.
              </p>
            </div>
          </div>

          {/* Skill groups */}
          <div className="mt-20 divide-y divide-white/10 border-y border-white/10">
            {skillGroups.map((group) => (
              <div
                key={group.number}
                className="group grid gap-8 py-10 lg:grid-cols-[0.7fr_1.3fr]"
              >
                {/* Group title */}
                <div className="flex gap-5">
                  <span className="pt-1 text-xs text-zinc-600">
                    {group.number}
                  </span>

                  <div>
                    <h3 className="text-xl font-medium text-white">
                      {group.title}
                    </h3>

                    <p className="mt-3 max-w-sm text-sm leading-6 text-zinc-500 lg:hidden">
                      {group.description}
                    </p>
                  </div>
                </div>

                {/* Group content */}
                <div>
                  <p className="hidden max-w-xl text-sm leading-6 text-zinc-500 lg:block">
                    {group.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-white/10
                        bg-white/[0.02] px-4 py-2 text-sm text-zinc-400
                        transition-all duration-300
                        hover:-translate-y-0.5 hover:border-cyan-400/30
                        hover:bg-cyan-400/[0.03] hover:text-zinc-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom note */}
          <div className="mt-12 flex flex-col gap-3 border-l border-cyan-400/30 pl-5 sm:flex-row sm:items-center sm:gap-5">
            <span className="text-xs uppercase tracking-widest text-zinc-600">
              Current mindset
            </span>

            <span className="text-sm text-zinc-400">
              Learn the fundamentals → build real things → go deeper
            </span>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}