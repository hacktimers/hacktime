import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import Image from "next/image";
import Link from "next/link";

const teamMembers = [
  {
    name: "Tarun Srivastava",
    role: "Systems & Research",
    thought: "Being lost is the vehicle, curiousity is the fuel.",
    image: "/assets/team/tarun.jpg",
  },
  {
    name: "Lucky Kumar",
    role: "Frontend & UX",
    thought:
      "A good interface should feel invisible, letting the code speak for itself.",
    image: "/assets/team/lucky.jpg",
  },
  {
    name: "Ashish Kumar Chandravanshi",
    role: "Backend & ML",
    thought: "The best systems are the ones you don't have to think about.",
    image: "/assets/team/ashish.jpg",
  },
];

export default function TeamPage() {
  return (
    <>
      <main className="min-h-svh bg-[var(--background)] px-6 py-32 sm:px-10">
        <Navbar />
        <div className="mx-auto max-w-6xl mb-60">
          <div className="mb-20 flex flex-col items-center text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-[family-name:var(--font-phantom)] text-sm font-medium text-[var(--foreground)]">
              The Collective
            </div>
            <h1 className="mb-6 font-[family-name:var(--font-zarathustra)] text-5xl leading-tight text-white sm:text-6xl md:text-7xl">
              The <span className="text-[var(--brand-red)]">Members</span>
            </h1>
            <p className="max-w-2xl text-balance font-[family-name:var(--font-phantom)] text-lg leading-relaxed text-[var(--muted)] sm:text-xl">
              We started Hack Time from a school lab. Three friends with a
              shared obsession for building, breaking, and understanding how
              computers work.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((member) => (
              <div
                key={member.name}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#1a1a1f] transition-all duration-500 hover:border-[var(--brand-red)]/50"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-white/5">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1f] via-transparent to-transparent opacity-80" />
                </div>

                <div className="relative flex flex-col p-6 sm:p-8">
                  <h3 className="font-[family-name:var(--font-zarathustra)] text-2xl text-white">
                    {member.name}
                  </h3>
                  <p className="mt-2 font-[family-name:var(--font-phantom)] text-sm font-medium text-[var(--brand-red)] uppercase tracking-wider">
                    {member.role}
                  </p>

                  <p className="mt-4 font-[family-name:var(--font-phantom)] text-sm leading-relaxed text-[var(--muted)] italic">
                    "{member.thought}"
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-32 flex flex-col items-center rounded-3xl border border-white/10 bg-white/5 p-12 text-center backdrop-blur-sm">
            <h2 className="mb-4 font-[family-name:var(--font-zarathustra)] text-3xl text-white sm:text-4xl">
              Want to build with us?
            </h2>
            <p className="mb-8 max-w-xl text-balance font-[family-name:var(--font-phantom)] text-lg text-[var(--muted)]">
              We are always looking for the next generation of builders. If you
              are obsessed with how things work, we want to hear from you.
            </p>
            <a
              href="mailto:join@hacktime.in"
              className="rounded-full bg-[var(--foreground)] px-8 py-4 font-[family-name:var(--font-phantom)] text-base font-semibold text-[var(--background)] transition-all hover:scale-105 hover:bg-[var(--brand-red)] hover:text-white"
            >
              Email us to join
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
