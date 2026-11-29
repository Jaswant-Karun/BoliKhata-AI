import { Navbar } from "@/components/landing/Navbar";
import { HeroSection } from "@/components/landing/HeroSection";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { ProblemSolutionSection } from "@/components/landing/ProblemSolutionSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { LanguagesSection } from "@/components/landing/LanguagesSection";
import { InteractiveDemoSection } from "@/components/landing/InteractiveDemoSection";
import { MobileShowcaseSection } from "@/components/landing/MobileShowcaseSection";
import { SecuritySection } from "@/components/landing/SecuritySection";
import { FaqSection } from "@/components/landing/FaqSection";
import { Footer } from "@/components/landing/Footer";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white overflow-x-hidden">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <HowItWorksSection />
        <ProblemSolutionSection />
        <FeaturesSection />
        <LanguagesSection />
        <InteractiveDemoSection />
        <MobileShowcaseSection />
        <SecuritySection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
