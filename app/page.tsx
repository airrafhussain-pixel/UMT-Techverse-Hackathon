import HeroSection from "@/components/hero";
import EcosystemDiagram from "@/components/customproduct";
import DigitalIdentityShowcase from "@/components/videosection";
import BookJourneysSection from "@/components/testimonials";
import CommunityMissionSection from "@/components/articles";
import PointsTopUpSection from "@/components/freeResources";
import ListBookCTA from "@/components/MarketReadyCTASection";

export default function Home() {
  return (
    <main className="bg-[#0a0a0a]">
      <section id="how-it-works">
        <HeroSection />
      </section>

      <DigitalIdentityShowcase />

      <section id="logic">
        <EcosystemDiagram />
      </section>

      <section id="timeline">
        <BookJourneysSection />
      </section>

      <section id="points">
        <PointsTopUpSection />
      </section>

      <section id="faqs">
        <CommunityMissionSection />
      </section>

      <section id="signup">
        <ListBookCTA />
      </section>
    </main>
  );
}