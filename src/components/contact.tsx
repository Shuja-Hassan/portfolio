import ScrollReveal from "@/components/scroll-reveal";

export default function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-white/10 px-6 py-32 lg:px-8"
    >
      <ScrollReveal>
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-16 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
            {/* Label */}
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-cyan-400">
                05 — Contact
              </p>

              <p className="mt-4 max-w-xs text-sm leading-6 text-zinc-600">
                Have an idea, project, or opportunity worth talking about?
              </p>
            </div>

            {/* Content */}
            <div>
              <h2 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-7xl">
                Let&apos;s build something
                <span className="text-zinc-500"> interesting.</span>
              </h2>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-400">
                I&apos;m always interested in learning, collaborating, and
                working on ideas that combine technology with real-world
                problems.
              </p>

              {/* Email CTA */}
              <a
                href="mailto:shujahassan148@gmail.com"
                className="group mt-10 inline-flex items-center gap-3 border-b
                border-white/20 pb-2 text-lg text-white
                transition-colors duration-300
                hover:border-cyan-400 hover:text-cyan-400"
              >
                shujahassan148@gmail.com

                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>

              {/* Social links */}
              <div className="mt-16 flex flex-wrap gap-x-8 gap-y-4">
                <a
                  href="https://github.com/Shuja-Hassan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-zinc-500 transition-colors hover:text-white"
                >
                  GitHub ↗
                </a>

                <a
                  href="https://www.linkedin.com/in/shujahassan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-zinc-500 transition-colors hover:text-white"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}