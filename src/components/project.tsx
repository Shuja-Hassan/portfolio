import ScrollReveal from "@/components/scroll-reveal";
import ProjectSpotlight from "@/components/project-spotlight";

export default function Projects() {
  const chartHeights = [35, 48, 42, 68, 55, 76, 62, 88, 70, 94, 82, 100];

  return (
    <section
      id="work"
      className="border-t border-white/10 px-6 py-32 lg:px-8"
    >
      <ScrollReveal>
        <div className="mx-auto max-w-7xl">
          {/* Section heading */}
          <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-cyan-400">
                02 — Selected Work
              </p>
            </div>

            <div>
              <h2 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Things I&apos;m
                <span className="text-zinc-500"> building.</span>
              </h2>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
                A collection of projects where I experiment with AI, software
                engineering, product design, and ideas that solve real
                problems.
              </p>
            </div>
          </div>

          {/* Marketrix */}
          <ProjectSpotlight
            className="group relative mt-20 overflow-hidden rounded-3xl
            border border-white/10 bg-white/[0.02]"
          >
            {/* Project visual */}
            <div className="relative min-h-[420px] overflow-hidden border-b border-white/10 bg-[#080808]">
              {/* Ambient project glow */}
              <div
                className="pointer-events-none absolute right-[-10%] top-[-30%]
                h-[500px] w-[500px] rounded-full bg-cyan-400/[0.07]
                blur-[120px] transition-transform duration-700
                group-hover:scale-110"
              />

              {/* Dashboard */}
              <div
                className="absolute inset-8 overflow-hidden rounded-2xl
                border border-white/10 bg-[#0c0c0c] shadow-2xl
                transition-transform duration-700 group-hover:-translate-y-2
                sm:inset-12 lg:inset-16"
              >
                {/* Dashboard header */}
                <div className="flex h-12 items-center border-b border-white/10 px-4">
                  <div className="flex gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-white/20" />
                    <span className="h-2 w-2 rounded-full bg-white/20" />
                    <span className="h-2 w-2 rounded-full bg-white/20" />
                  </div>

                  <div className="ml-6 h-2 w-24 rounded-full bg-white/10" />
                </div>

                {/* Dashboard body */}
                <div className="flex h-[calc(100%-48px)]">
                  {/* Sidebar */}
                  <div className="hidden w-32 border-r border-white/10 p-4 sm:block">
                    <div className="h-3 w-14 rounded bg-cyan-400/30" />

                    <div className="mt-8 space-y-4">
                      <div className="h-2 w-16 rounded bg-white/10" />
                      <div className="h-2 w-20 rounded bg-white/5" />
                      <div className="h-2 w-14 rounded bg-white/5" />
                      <div className="h-2 w-16 rounded bg-white/5" />
                    </div>
                  </div>

                  {/* Main dashboard */}
                  <div className="flex-1 p-5 sm:p-7">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="h-3 w-24 rounded bg-white/20" />
                        <div className="mt-2 h-2 w-32 rounded bg-white/5" />
                      </div>

                      <div className="h-7 w-20 rounded-full border border-white/10 bg-white/[0.03]" />
                    </div>

                    {/* KPI cards */}
                    <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
                      <div className="rounded-lg border border-white/10 bg-white/[0.02] p-3">
                        <div className="h-2 w-12 rounded bg-white/10" />
                        <div className="mt-3 h-4 w-16 rounded bg-cyan-400/30" />
                      </div>

                      <div className="rounded-lg border border-white/10 bg-white/[0.02] p-3">
                        <div className="h-2 w-12 rounded bg-white/10" />
                        <div className="mt-3 h-4 w-14 rounded bg-white/20" />
                      </div>

                      <div className="hidden rounded-lg border border-white/10 bg-white/[0.02] p-3 lg:block">
                        <div className="h-2 w-12 rounded bg-white/10" />
                        <div className="mt-3 h-4 w-16 rounded bg-white/20" />
                      </div>

                      <div className="hidden rounded-lg border border-white/10 bg-white/[0.02] p-3 lg:block">
                        <div className="h-2 w-12 rounded bg-white/10" />
                        <div className="mt-3 h-4 w-14 rounded bg-white/20" />
                      </div>
                    </div>

                    {/* Chart */}
                    <div className="mt-4 h-32 rounded-lg border border-white/10 bg-white/[0.015] p-4">
                      <div className="flex h-full items-end gap-2">
                        {chartHeights.map((height, index) => (
                          <div
                            key={index}
                            className="flex-1 rounded-t bg-cyan-400/20 transition-all duration-500 group-hover:bg-cyan-400/30"
                            style={{ height: `${height}%` }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Project information */}
            <div className="p-8 sm:p-12 lg:p-16">
              <div className="flex flex-col justify-between gap-10 lg:flex-row">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-cyan-400">
                      Featured Project
                    </span>

                    <span className="h-px w-8 bg-white/20" />

                    <span className="text-sm text-zinc-600">
                      In Development
                    </span>
                  </div>

                  <h3 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
                    Marketrix
                  </h3>

                  <p className="mt-6 text-lg leading-8 text-zinc-400">
                    A centralized commerce intelligence platform designed to
                    bring multiple e-commerce channels into one command
                    center.
                  </p>

                  <p className="mt-4 leading-7 text-zinc-500">
                    The goal is simple: give merchants a fast,
                    decision-ready overview of their business without forcing
                    them to jump between different dashboards and platforms.
                  </p>
                </div>

                {/* Project details */}
                <div className="w-full max-w-sm">
                  <div className="border-t border-white/10 py-5">
                    <p className="text-xs uppercase tracking-widest text-zinc-600">
                      Role
                    </p>

                    <p className="mt-2 text-sm text-zinc-300">
                      Founder · Product · Engineering
                    </p>
                  </div>

                  <div className="border-t border-white/10 py-5">
                    <p className="text-xs uppercase tracking-widest text-zinc-600">
                      Stack
                    </p>

                    <p className="mt-2 text-sm leading-6 text-zinc-300">
                      Next.js · TypeScript · Tailwind · Supabase · PostgreSQL
                    </p>
                  </div>

                  <div className="border-y border-white/10 py-5">
                    <p className="text-xs uppercase tracking-widest text-zinc-600">
                      Focus
                    </p>

                    <p className="mt-2 text-sm leading-6 text-zinc-300">
                      Multi-channel commerce · Analytics · Inventory ·
                      Automation
                    </p>
                  </div>
                </div>
              </div>

              {/* Technology tags */}
              <div className="mt-12 flex flex-wrap gap-2">
                {[
                  "AI / ML",
                  "SaaS",
                  "E-commerce",
                  "Analytics",
                  "Multi-tenancy",
                  "API Integrations",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 px-4 py-2
                    text-xs text-zinc-500 transition-colors duration-300
                    hover:border-cyan-400/30 hover:text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </ProjectSpotlight>

          {/* More in progress */}
          <div className="mt-16 border-t border-white/10 pt-10">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.6)]" />

                  <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                    More in progress
                  </p>
                </div>

                <h3 className="mt-4 text-2xl font-medium tracking-tight text-zinc-200 sm:text-3xl">
                  More ideas are taking shape.
                </h3>

                <p className="mt-4 max-w-xl text-base leading-7 text-zinc-500">
                  I&apos;m currently exploring AI / ML, full-stack development,
                  and new ideas that can become useful products. As those
                  experiments turn into real projects, they&apos;ll find their
                  place here.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 lg:max-w-sm lg:justify-end">
                {["AI / ML", "Full-Stack", "Experiments"].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 px-4 py-2
                    text-xs text-zinc-600 transition-colors duration-300
                    hover:border-cyan-400/20 hover:text-zinc-400"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}