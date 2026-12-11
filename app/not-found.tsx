import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/navbar";

export default function NotFound() {
  return (
    <main className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-[var(--background)] px-6 py-24 text-center">
      <Navbar />

      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--brand-red)]/20 blur-[120px]" />

      <div className="relative z-10 flex w-full max-w-3xl flex-col items-center">
        <div className="relative mb-8 w-64 sm:w-80">
          <Image
            src="/assets/mascot/hacktime_not-found.png"
            alt="Sad puppy mascot"
            width={400}
            height={400}
            className="h-auto w-full drop-shadow-[0_0_30px_rgba(236,55,80,0.3)]"
            priority
          />
        </div>

        <h1 className="mb-4 font-[family-name:var(--font-zarathustra)] text-8xl leading-none text-[var(--foreground)] sm:text-9xl md:text-[140px] tracking-tighter">
          4<span className="text-[var(--brand-red)]">0</span>4
        </h1>

        <h2 className="mb-4 font-[family-name:var(--font-phantom)] text-2xl font-semibold text-white sm:text-3xl">
          Page not found.
        </h2>
        <p className="mb-10 max-w-md text-balance font-[family-name:var(--font-phantom)] text-lg leading-relaxed text-[var(--muted)]">
          Even our best engineers (and this sad puppy) couldn't dig this deep.
          The page you're looking for doesn't exist or has been moved.
        </p>

        <Link
          href="/"
          className="group inline-flex items-center justify-center gap-2 rounded-full bg-[var(--foreground)] px-8 py-4 font-[family-name:var(--font-phantom)] text-base font-semibold text-[var(--background)] transition-colors hover:bg-[var(--brand-red)] hover:text-white"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-transform group-hover:-translate-x-1"
          >
            <path d="M19 12H5" />
            <path d="m12 19-7-7 7-7" />
          </svg>
          Back to Home
        </Link>
      </div>
    </main>
  );
}
