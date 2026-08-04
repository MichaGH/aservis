import { Topbar } from "@/components/layout/Topbar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/homepage/HeroSection";
import { ServicesSection } from "@/components/homepage/ServicesSection";
import { IntrastatSection } from "@/components/homepage/IntrastatSection";
import { ProcessSection } from "@/components/homepage/ProcessSection";
import { WhySection } from "@/components/homepage/WhySection";
import { ContactSection } from "@/components/homepage/ContactSection";

export default function Home() {
  return (
    <div className="overflow-hidden bg-white">
      <Topbar />
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection />
        <IntrastatSection />
        <ProcessSection />
        <WhySection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
