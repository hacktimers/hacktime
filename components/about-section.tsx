import Image from "next/image";

export function AboutSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[var(--background)] px-6 py-24 sm:py-32">
      <div className="pointer-events-none absolute left-0 top-0 -z-10 h-[300px] w-full bg-gradient-to-b from-[var(--brand-red)]/10 to-transparent" />

      <div className="mx-auto flex max-w-7xl flex-col items-center gap-16 lg:flex-row lg:gap-16 xl:gap-24">
        <div className="flex w-full flex-col gap-6 lg:w-5/12 lg:items-start text-center lg:text-left">
          <div className="mb-2 inline-flex w-fit items-center gap-2 self-center rounded-full border border-white/10 bg-white/5 px-4 py-1.5 font-[family-name:var(--font-phantom)] text-sm font-medium text-[var(--foreground)] lg:self-start">
            Origin Story
          </div>

          <h2 className="font-[family-name:var(--font-zarathustra)] text-4xl leading-[1.1] text-[var(--foreground)] sm:text-5xl md:text-5xl xl:text-6xl">
            Built by students. <br className="hidden sm:block" />
            <span className="text-[var(--brand-red)]">
              Powered by curiosity.
            </span>
          </h2>

          <div className="flex flex-col gap-4 font-[family-name:var(--font-phantom)] text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            <p>
              Hack Time started with just three friends
              <strong> Tarun Srivastava</strong>, <strong> Lucky Kumar</strong>,
              and <strong>Ashish Kumar Chandravanshi</strong> messing around in
              our school&apos;s computer lab.
            </p>
            <p>
              What began as a shared curiosity quickly turned into a mission: to
              build a collective of the sharpest, most driven minds across India
              and the APAC region.
            </p>
            <p>
              We aren&apos;t just here to learn; we&apos;re here to build real
              projects, dive deep into cybersecurity, conduct research, and host
              legendary events. We are looking for the next generation of
              builders.
            </p>
          </div>
        </div>

        <div className="relative w-full lg:w-7/12 mt-12 lg:mt-0">
          <div className="absolute -inset-4 -z-10 rotate-2 rounded-[2.5rem] bg-gradient-to-tr from-[var(--brand-red)]/20 to-transparent blur-2xl" />

          <div className="group relative overflow-visible rounded-[2.5rem] border border-white/10 bg-white/5 p-2 backdrop-blur-sm transition-all duration-500 hover:border-[var(--brand-red)]/50">
            <Image
              src="/assets/hacktime_group_photo2.jpg"
              alt="The founding members of Hack Time"
              width={1200}
              height={800}
              className="h-auto w-full rounded-[2rem] object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-[1.02]"
              sizes="(max-width: 1024px) 100vw, 60vw"
            />

            <Image
              src="/assets/mascot/mascot_one.png"
              alt="Hack Time Mascot"
              width={300}
              height={300}
              className="absolute -top-16 -right-4 z-10 h-auto w-32 sm:w-48 md:w-56 rotate-12 drop-shadow-2xl transition-all duration-300 hover:scale-110 hover:-rotate-6"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
