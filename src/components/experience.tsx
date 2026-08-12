import ScrollReveal from "@/components/scroll-reveal";

const journey = [
  {
    number: "01",
    title: "AI Foundations",
    description:
      "Building a foundation in artificial intelligence through programming, mathematics, and core AI concepts.",
    tags: ["AI", "Programming", "Mathematics"],
  },
  {
    number: "02",
    title: "Software Foundations",
    description:
      "Developing stronger software engineering skills through programming, object-oriented design, databases, and application development.",
    tags: ["Software", "OOP", "Databases"],
  },
  {
    number: "03",
    title: "Building Marketrix",
    description:
      "Putting those foundations into practice by designing and building Marketrix, a commerce intelligence SaaS concept.",
    tags: ["SaaS", "Product", "Full-Stack"],
  },
  {
    number: "04",
    title: "Exploring What's Next",
    description:
      "Continuing to explore AI / ML, AI engineering, full-stack development, and new ideas that can become meaningful products.",
    tags: ["AI / ML", "AI Engineering", "Full-Stack"],
  },
];

export default function Experience() {
  return (
    <section
      id="journey"
      className="border-t border-white/10 px-6 py-32 lg:px-8"
    >
      <ScrollReveal>
        <div className="mx-auto max-w-7xl">
          {/* Section heading */}
          <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-cyan-400">
                03 — Learning Journey
              </p>
            </div>

            <div>
              <h2 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Learning in public.
                <br />
                <span className="text-zinc-500">
                  Building in practice.
                </span>
              </h2>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
                I&apos;m building my skills through continuous learning,
                experimentation, and real projects rather than following a
                single fixed path.
              </p>
            </div>
          </div>

          {/* Journey */}
          <div className="mt-20">
            {journey.map((item, index) => (
              <div
                key={item.number}
                className="group relative grid gap-6 border-t border-white/10 py-8
                transition-colors duration-300 hover:border-cyan-400/20
                sm:grid-cols-[80px_1fr] lg:grid-cols-[100px_1fr_280px]"
              >
                {/* Number */}
                <div className="text-sm font-medium tracking-widest text-zinc-600 transition-colors duration-300 group-hover:text-cyan-400">
                  {item.number}
                </div>

                {/* Content */}
                <div className="max-w-2xl">
                  <h3 className="text-2xl font-medium tracking-tight text-zinc-200 transition-colors duration-300 group-hover:text-white sm:text-3xl">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-base leading-7 text-zinc-500 transition-colors duration-300 group-hover:text-zinc-400">
                    {item.description}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap content-start gap-2 lg:justify-end">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 px-3 py-1.5
                      text-[11px] text-zinc-600 transition-colors duration-300
                      group-hover:border-white/15 group-hover:text-zinc-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Progress indicator */}
                {index < journey.length - 1 && (
                  <div
                    className="pointer-events-none absolute bottom-0 left-[39px]
                    hidden h-3 w-px bg-gradient-to-b from-white/10 to-transparent
                    sm:block lg:left-[49px]"
                  />
                )}
              </div>
            ))}
          </div>

          {/* Closing statement */}
          <div className="mt-16 border-y border-white/10 py-8">
            <p className="max-w-3xl text-base leading-7 text-zinc-500">
              There&apos;s no fixed destination yet. I&apos;m focused on
              learning deeply, building useful things, and letting the work
              shape where I go next.
            </p>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}