import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import EnquiryCTASection from "@/components/sections/EnquiryCTASection";
import FAQSection from "@/components/sections/FAQSection";
import HeroSection from "@/components/sections/HeroSection";
import InteriorShowcaseSection from "@/components/sections/InteriorShowcaseSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import WhyChooseUsSection from "@/components/sections/WhyChooseUsSection";
import WhyInvestSection from "@/components/sections/WhyInvestSection";
import MotionProvider from "@/components/animations/MotionProvider";
import LeadProvider from "@/components/leads/LeadProvider";

export default function Home() {
  return (
    <MotionProvider>
      <LeadProvider>
      <Navbar />
      <main>
        <HeroSection />
        <WhyInvestSection />
        <ProjectsSection />
        <WhyChooseUsSection />
        {/* The gallery pins while scrolling, so the anchors live on a plain wrapper outside it. */}
        <div id="lifestyle" className="relative">
          <span id="gallery" className="absolute left-0 top-[16rem]" aria-hidden="true" />
          <InteriorShowcaseSection />
        </div>
        <FAQSection />
        <div id="enquire">
          <EnquiryCTASection />
        </div>
      </main>
      <Footer />
      </LeadProvider>
    </MotionProvider>
  );
}
