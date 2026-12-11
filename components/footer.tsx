import Link from "next/link";
import Image from "next/image";

async function getCurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const currentYear = await getCurrentYear();

  return (
    <footer className="relative w-full overflow-hidden bg-[#131317]">
      <div className="w-full bg-[var(--background)]">
        <svg
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          className="block h-[clamp(28px,4vw,56px)] w-full"
        >
          <path
            d="M0,40 C240,40 240,0 480,0 C720,0 720,40 960,40 C1200,40 1200,0 1440,0 V80 H0 Z"
            fill="#131317"
          />
          <path
            d="M0,40 C240,40 240,0 480,0 C720,0 720,40 960,40 C1200,40 1200,0 1440,0"
            fill="none"
            stroke="#ffffff"
            strokeWidth={4}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>

      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[300px] w-full max-w-3xl -translate-x-1/2 translate-y-1/2 rounded-full bg-[var(--brand-red)]/10 blur-[100px]" />

      <div className="mx-auto flex max-w-7xl flex-col px-6 pt-8 pb-8 sm:px-10 sm:pt-10 sm:pb-10">
        <div className="flex flex-col justify-between gap-12 lg:flex-row">
          <div className="flex max-w-sm flex-col gap-6">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/assets/stickers/hacktime_sticker.png"
                alt="Hacktime Logo"
                width={200}
                height={50}
                className="h-8 w-auto object-contain"
              />
            </Link>
            <p className="font-[family-name:var(--font-phantom)] text-base leading-relaxed text-[var(--muted)]">
              An independent collective of curious minds backed by Hack Club and
              ran by Hack Clubbers.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-white transition-colors hover:bg-[var(--brand-red)] hover:text-white"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                </svg>
              </a>
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-white transition-colors hover:bg-[var(--brand-red)] hover:text-white"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-white transition-colors hover:bg-[var(--brand-red)] hover:text-white"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:gap-16">
            <div className="flex flex-col gap-4">
              <h4 className="font-[family-name:var(--font-phantom)] text-sm font-bold uppercase tracking-wider text-white">
                Explore
              </h4>
              <Link
                href="#"
                className="font-[family-name:var(--font-phantom)] text-sm text-[var(--muted)] transition-colors hover:text-[var(--brand-red)]"
              >
                About Us
              </Link>
              <Link
                href="/mission"
                className="font-[family-name:var(--font-phantom)] text-sm text-[var(--muted)] transition-colors hover:text-[var(--brand-red)]"
              >
                Our Mission
              </Link>
              <Link
                href="/team"
                className="font-[family-name:var(--font-phantom)] text-sm text-[var(--muted)] transition-colors hover:text-[var(--brand-red)]"
              >
                Team
              </Link>
            </div>

            {/* <div className="flex flex-col gap-4">
              <h4 className="font-[family-name:var(--font-phantom)] text-sm font-bold uppercase tracking-wider text-white">
                Resources
              </h4>
              <Link
                href="#"
                className="font-[family-name:var(--font-phantom)] text-sm text-[var(--muted)] transition-colors hover:text-[var(--brand-red)]"
              >
                Blog
              </Link>
              <Link
                href="#"
                className="font-[family-name:var(--font-phantom)] text-sm text-[var(--muted)] transition-colors hover:text-[var(--brand-red)]"
              >
                Projects
              </Link>
              <Link
                href="#"
                className="font-[family-name:var(--font-phantom)] text-sm text-[var(--muted)] transition-colors hover:text-[var(--brand-red)]"
              >
                Code of Conduct
              </Link>
            </div> */}

            <div className="flex flex-col gap-4">
              <h4 className="font-[family-name:var(--font-phantom)] text-sm font-bold uppercase tracking-wider text-white">
                Connect
              </h4>
              <Link
                href="mailto:join@hacktime.in"
                className="font-[family-name:var(--font-phantom)] text-sm text-[var(--muted)] transition-colors hover:text-[var(--brand-red)]"
              >
                Join the Community
              </Link>
              <Link
                href="mailto:direct@hacktime.in"
                className="font-[family-name:var(--font-phantom)] text-sm text-[var(--muted)] transition-colors hover:text-[var(--brand-red)]"
              >
                Contact Us
              </Link>
              {/* <Link
                href="#"
                className="font-[family-name:var(--font-phantom)] text-sm text-[var(--muted)] transition-colors hover:text-[var(--brand-red)]"
              >
                Donate
              </Link> */}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-6 sm:flex-row sm:gap-4">
          <p className="font-[family-name:var(--font-phantom)] text-sm text-[var(--muted)]">
            © {currentYear} Hacktime. All rights reserved.
          </p>
          <p className="font-[family-name:var(--font-phantom)] text-sm text-[var(--muted)] text-center sm:text-right">
            Most artwork inspired by and credited to{" "}
            <a
              href="https://hackclub.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--foreground)] font-medium underline underline-offset-4 decoration-[var(--brand-red)] transition-colors hover:text-[var(--brand-red)]"
            >
              Hack Club
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
