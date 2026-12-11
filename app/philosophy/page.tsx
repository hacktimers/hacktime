import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import Link from "next/link";

export default function MissionPage() {
  return (
    <>
      <main className="min-h-svh bg-[var(--background)] px-6 py-32 sm:px-10">
        <div className="mx-auto max-w-5xl mb-60">
          <Navbar />
          <div className="mb-24 flex flex-col items-center text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-[family-name:var(--font-phantom)] text-sm font-medium text-[var(--foreground)]">
              Our Manifesto
            </div>
            <h1 className="mb-8 font-[family-name:var(--font-zarathustra)] text-5xl leading-[1.1] text-white sm:text-6xl md:text-7xl lg:text-8xl">
              We reject the{" "}
              <span className="text-[var(--brand-red)]">rat race.</span>
            </h1>
            <p className="max-w-3xl text-balance font-[family-name:var(--font-phantom)] text-lg leading-relaxed text-[var(--muted)] sm:text-xl md:text-2xl">
              In India, computing has been reduced to a single question: "Which
              college, and what package?" We, as a collective, reject that
              reduction.
            </p>
          </div>

          <div className="flex flex-col gap-24">
            <div className="grid grid-cols-1 gap-8 border-t border-white/10 pt-12 md:grid-cols-12 md:gap-16">
              <div className="md:col-span-4">
                <span className="flex items-center gap-3 font-[family-name:var(--font-phantom)] text-sm font-bold uppercase tracking-widest text-[var(--brand-red)]">
                  <span className="h-px w-8 bg-[var(--brand-red)]"></span>
                  Beyond the Exam
                </span>
                <h2 className="mt-4 font-[family-name:var(--font-zarathustra)] text-3xl leading-tight text-white sm:text-4xl">
                  A rank is not a measure of your mind.
                </h2>
              </div>
              <div className="flex flex-col gap-6 font-[family-name:var(--font-phantom)] text-lg leading-relaxed text-[var(--muted)] md:col-span-8">
                <p>
                  We watch too many brilliant teenagers spend their entire youth
                  memorizing formulas and grinding through JEE, NEET, or GATE,
                  just to prove they belong. They optimize for a percentile and
                  forget how to actually build.
                </p>
                <p>
                  We reject the idea that a rank, an IIT tag, or a tier-1
                  college defines your potential. We've met incredible engineers
                  who failed exams, and we've met useless coders who scored
                  perfectly. The exam is a filter, not a reflection of your
                  soul. We care about what you can build, not what you scored.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 border-t border-white/10 pt-12 md:grid-cols-12 md:gap-16">
              <div className="md:col-span-4">
                <span className="flex items-center gap-3 font-[family-name:var(--font-phantom)] text-sm font-bold uppercase tracking-widest text-[var(--brand-red)]">
                  <span className="h-px w-8 bg-[var(--brand-red)]"></span>
                  Death to the Timeline
                </span>
                <h2 className="mt-4 font-[family-name:var(--font-zarathustra)] text-3xl leading-tight text-white sm:text-4xl">
                  You are not late.
                </h2>
              </div>
              <div className="flex flex-col gap-6 font-[family-name:var(--font-phantom)] text-lg leading-relaxed text-[var(--muted)] md:col-span-8">
                <p>
                  Indian society pushes a brutal timeline: crack the exam at 17,
                  graduate by 21, get a corporate job by 22, settle down by 25.
                  If you deviate, you are labeled a failure.
                </p>
                <p>
                  We think that is garbage. Curiosity has no age limit. Whether
                  you are 15 trying to figure out your first line of code, or 30
                  and deciding you want to explore cybersecurity, there is a
                  place here for you. Your timeline is yours alone. Don't let
                  the fear of "falling behind" stop you from doing the work you
                  actually love.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 border-t border-white/10 pt-12 md:grid-cols-12 md:gap-16">
              <div className="md:col-span-4">
                <span className="flex items-center gap-3 font-[family-name:var(--font-phantom)] text-sm font-bold uppercase tracking-widest text-[var(--brand-red)]">
                  <span className="h-px w-8 bg-[var(--brand-red)]"></span>
                  Intrinsic Worth
                </span>
                <h2 className="mt-4 font-[family-name:var(--font-zarathustra)] text-3xl leading-tight text-white sm:text-4xl">
                  Code for the sake of it.
                </h2>
              </div>
              <div className="flex flex-col gap-6 font-[family-name:var(--font-phantom)] text-lg leading-relaxed text-[var(--muted)] md:col-span-8">
                <p>
                  Computing is an instrument of science, art, and human
                  creativity. It has intrinsic worth that has nothing to do with
                  your future salary. Building a system, breaking a kernel, or
                  writing a clean algorithm is beautiful on its own.
                </p>
                <p>
                  We are not here to network, we are not here to build a resume,
                  and we are not here to "upskill" for the job market. We are
                  here because we are obsessed with how things work. We build
                  things because we can, and because it's fun.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-32 flex flex-col items-start rounded-3xl border border-white/10 bg-[#1a1a1f] p-8 sm:p-16 relative overflow-hidden">
            <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-[var(--brand-red)] to-transparent" />

            <h2 className="mb-6 font-[family-name:var(--font-zarathustra)] text-4xl leading-tight text-white sm:text-5xl">
              We are an invite-only collective.
            </h2>
            <p className="mb-10 max-w-2xl font-[family-name:var(--font-phantom)] text-lg leading-relaxed text-[var(--muted)]">
              If this philosophy resonates with you, and you have interesting
              work to show for it (no matter how weird or unpolished), we want
              to hear from you. Send us an email with a little about yourself.
            </p>

            <a
              href="mailto:join@hacktime.in"
              className="group flex items-center gap-3 rounded-full bg-[var(--foreground)] px-8 py-4 font-[family-name:var(--font-phantom)] text-base font-semibold text-[var(--background)] transition-all hover:scale-105 hover:bg-[var(--brand-red)] hover:text-white"
            >
              Email join@hacktime.in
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
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
