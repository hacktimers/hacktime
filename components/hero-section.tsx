import { HeroBackground } from "./hero-background";
import { SectionDivider } from "./section-divder";

export function HeroSection() {
  return (
    <section className="relative isolate flex min-h-svh flex-col items-center justify-center overflow-hidden px-6 py-16 pb-24 md:py-24 md:pb-32 text-center">
      <style>{`
        @keyframes rainbow-shift {
          0% { background-position: 0% center; }
          100% { background-position: -200% center; }
        }
        .animate-rainbow {
          background-size: 200% auto;
          animation: rainbow-shift 4s linear infinite;
        }
      `}</style>

      <HeroBackground />

      <div className="relative flex w-full max-w-4xl flex-col items-center gap-8">
        <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[120%] w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--background)]/70 blur-[100px]" />

        <div className="flex w-full flex-col items-center gap-6">
          <h1 className="w-full font-[family-name:var(--font-zarathustra)] text-4xl leading-[1.05] text-white sm:text-5xl md:text-7xl lg:text-8xl tracking-tight">
            For those who <br />
            <span className="animate-rainbow bg-[linear-gradient(to_right,#ff4b4b,#ff9d4b,#ffd84b,#4bff88,#4bd8ff,#9d4bff,#ff4b4b)] bg-clip-text text-transparent pb-2 inline-block">
              dig deeper.
            </span>
          </h1>

          <p className="max-w-[42rem] text-balance font-[family-name:var(--font-phantom)] text-base leading-relaxed text-[var(--foreground)]/80 sm:text-lg md:text-xl tracking-wide">
            Hacktime is an independent collective of curious minds exploring
            computing through engineering, research, and experimentation.
          </p>
        </div>

        <a
          href="mailto:join@hacktime.in"
          className="mt-2 inline-flex items-center justify-center rounded-full bg-[var(--foreground)] px-8 py-3 font-[family-name:var(--font-phantom)] text-base font-semibold text-[var(--background)] transition-all hover:scale-105 hover:bg-[var(--brand-red)] hover:text-white"
        >
          Join the collective
        </a>
      </div>

      <SectionDivider />
    </section>
  );
}
