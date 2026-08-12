import AmbientGlow from "@/components/ambient-glow";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-20">
      {/* Interactive ambient glow */}
      <AmbientGlow />

      <div className="relative mx-auto w-full max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
        <div className="max-w-5xl">
          {/* Status */}
          <div className="hero-fade-up mb-8 flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.8)]"
            />

            <span className="text-sm font-medium tracking-wide text-zinc-400">
              AI Student · Builder · Developer
            </span>
          </div>

          {/* Main heading */}
          <h1
            className="hero-fade-up hero-delay-100 text-5xl font-semibold
            leading-[1.05] tracking-tight sm:text-6xl lg:text-8xl"
          >
            Building at the
            <br />
            intersection of{" "}
            <span className="text-cyan-400">AI</span>
            <br />
            &amp; software.
          </h1>

          {/* Description */}
          <p
            className="hero-fade-up hero-delay-200 mt-8 max-w-2xl
            text-lg leading-8 text-zinc-400 sm:text-xl"
          >
            I&apos;m Shuja Hassan — an AI student who enjoys turning ideas
            into useful products, from intelligent systems to modern
            full-stack applications.
          </p>

          {/* CTA */}
          <div
            className="hero-fade-up hero-delay-300 mt-10
            flex flex-col gap-4 sm:flex-row"
          >
            <a
              href="#work"
              className="group inline-flex h-12 items-center justify-center
              gap-2 rounded-full bg-white px-7 text-sm font-medium text-black
              transition-all duration-300 motion-reduce:transition-none
              hover:scale-[1.02] hover:bg-cyan-50
              focus-visible:outline-none focus-visible:ring-2
              focus-visible:ring-cyan-400 focus-visible:ring-offset-2
              focus-visible:ring-offset-[#050505]"
            >
              View my work

              <span className="transition-transform duration-300 motion-reduce:transition-none group-hover:translate-x-1">
                →
              </span>
            </a>

            <a
              href="#contact"
              className="inline-flex h-12 items-center justify-center
              rounded-full border border-white/15 px-7 text-sm font-medium
              text-white transition-all duration-300 motion-reduce:transition-none
              hover:border-cyan-400/50 hover:bg-cyan-400/10
              focus-visible:outline-none focus-visible:ring-2
              focus-visible:ring-cyan-400 focus-visible:ring-offset-2
              focus-visible:ring-offset-[#050505]"
            >
              Get in touch
            </a>
          </div>
        </div>

        {/* Hero metadata */}
        <div
          className="hero-fade-up hero-delay-400 mt-24 grid max-w-3xl
          grid-cols-2 gap-8 border-t border-white/10 pt-8 sm:grid-cols-3"
        >
          <div>
            <p className="text-xs uppercase tracking-widest text-zinc-600">
              Focus
            </p>

            <p className="mt-2 text-sm text-zinc-300">
              AI / ML &amp; Software
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest text-zinc-600">
              Currently
            </p>

            <p className="mt-2 text-sm text-zinc-300">
              Learning &amp; Building
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest text-zinc-600">
              Based in
            </p>

            <p className="mt-2 text-sm text-zinc-300">
              Pakistan
            </p>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        aria-hidden="true"
        className="hero-fade-up hero-delay-800 absolute bottom-8 left-1/2
        hidden -translate-x-1/2 flex-col items-center gap-3
        text-zinc-600 sm:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">
          Scroll
        </span>

        <div className="h-10 w-px bg-gradient-to-b from-zinc-600 to-transparent" />
      </div>
    </section>
  );
}