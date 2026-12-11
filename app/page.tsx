import { AboutSection } from "@/components/about-section";
import { Footer } from "@/components/footer";
import { HeroSection } from "@/components/hero-section";
import { JoinSection } from "@/components/join-section";
import { Navbar } from "@/components/navbar";
import { SectionDivider } from "@/components/section-divder";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <Navbar />
      <HeroSection />
      <SectionDivider />
      <AboutSection />
      <JoinSection />
      <Footer />
    </main>
  );
}
