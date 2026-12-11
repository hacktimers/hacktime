import Link from "next/link";

export function JoinSection() {
  return (
    <section
      id="join"
      className="relative w-full overflow-hidden bg-[var(--background)] px-6 py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(#ffffff15_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_20%,transparent_100%)]" />

      <div className="mx-auto flex max-w-6xl flex-col items-center">
        <div className="mb-16 flex flex-col items-center text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-[family-name:var(--font-phantom)] text-sm font-medium text-[var(--foreground)]">
            The Philosophy
          </div>
          <h2 className="font-[family-name:var(--font-zarathustra)] text-4xl leading-tight text-white sm:text-5xl md:text-6xl">
            We are an{" "}
            <span className="text-[var(--brand-red)]">invite-only</span>{" "}
            collective.
          </h2>
        </div>

        <div className="grid w-full grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-0">
          <div className="flex flex-col justify-center lg:pr-16">
            <div className="border-l-2 border-[var(--brand-red)] pl-6 sm:pl-8">
              <div className="flex flex-col gap-6 font-[family-name:var(--font-phantom)] text-lg leading-relaxed text-[var(--muted)] sm:text-xl">
                <p>
                  A lot of people treat tech just like a stepping stone to a
                  paycheck. Or worse, they spend years grinding through JEE and
                  competitive exams just to prove they can. We think that misses
                  the whole point.
                </p>
                <p>
                  We aren't here to optimize for test scores or build a resume.
                  To us, computers are canvases for art, tools for science, and
                  a way to understand how the world actually works. We just care
                  about building things that are genuinely interesting.
                </p>
                <p>
                  We believe that having a relationship with technology rooted
                  in pure curiosity, craftsmanship, and just sharing what you
                  know with others is worth holding onto. We build because we
                  are obsessed with how things work, not just because it looks
                  good on a college application.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <div className="flex flex-col rounded-3xl border border-white/10 bg-[#1a1a1f] p-8 shadow-2xl sm:p-12 relative overflow-hidden">
              <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-[var(--brand-red)] to-transparent" />

              <h3 className="mb-4 font-[family-name:var(--font-zarathustra)] text-3xl text-white">
                Think you belong here?
              </h3>

              <div className="mb-8 flex flex-col gap-4 font-[family-name:var(--font-phantom)] text-base leading-relaxed text-[var(--muted)]">
                <p>
                  Hack Time isn't for everyone. It's for the deeply curious, the
                  relentless tinkerers, and the people who dig deeper just
                  because they want to know how it works. No exam prep required.
                </p>
                <p>
                  If what we're saying makes sense to you, and you've got some
                  cool stuff to show for it, we'd love to hear from you.
                </p>
              </div>

              <div className="mt-auto flex flex-col gap-4">
                <a
                  href="mailto:join@hacktime.in"
                  className="group flex w-full items-center justify-center gap-2 rounded-full bg-[var(--foreground)] px-8 py-4 font-[family-name:var(--font-phantom)] text-base font-semibold text-[var(--background)] transition-all hover:scale-[1.02] hover:bg-[var(--brand-red)] hover:text-white"
                >
                  Email us to join
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transition-transform group-hover:translate-x-1"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
                <p className="text-center font-[family-name:var(--font-phantom)] text-sm text-[var(--muted)]">
                  Tell us a bit about yourself and what you've been working on.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
