import ScrollReveal from "@/components/scroll-reveal";

export default function About() {
  return (
    <section
      id="about"
      className="border-t border-white/10 px-6 py-32 lg:px-8"
    >
      <ScrollReveal>
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
            {/* Section label */}
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-cyan-400">
                01 — About
              </p>
            </div>

            {/* Main content */}
            <div>
              <h2 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Curious about how
                <span className="text-zinc-500"> things work.</span>
              </h2>

              <div className="mt-8 max-w-2xl space-y-6 text-lg leading-8 text-zinc-400">
                <p>
                  I&apos;m Shuja Hassan, an AI student and developer interested
                  in the space where intelligent systems and software
                  engineering meet.
                </p>

                <p>
                  I enjoy taking an idea, understanding the problem behind it,
                  and turning it into something people can actually use. My
                  current journey spans AI / ML, full-stack development,
                  product thinking, and the fundamentals that make software
                  reliable.
                </p>

                <p>
                  I&apos;m still exploring exactly where I&apos;ll specialize,
                  so for now I&apos;m focused on learning deeply, building
                  consistently, and finding problems worth solving.
                </p>
              </div>

              {/* Quick facts */}
              <div className="mt-12 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-3">
                <div>
                  <p className="text-xs uppercase tracking-widest text-zinc-600">
                    Education
                  </p>

                  <p className="mt-2 text-sm text-zinc-300">
                    Bachelor&apos;s in AI
                  </p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-widest text-zinc-600">
                    Interests
                  </p>

                  <p className="mt-2 text-sm text-zinc-300">
                    AI · Software · Products
                  </p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-widest text-zinc-600">
                    Approach
                  </p>

                  <p className="mt-2 text-sm text-zinc-300">
                    Learn · Build · Iterate
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}