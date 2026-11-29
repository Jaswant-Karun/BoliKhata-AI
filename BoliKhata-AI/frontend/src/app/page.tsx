import { Navbar } from "@/components/landing/Navbar";
import { HeroSection } from "@/components/landing/HeroSection";
import { ProblemSolutionSection } from "@/components/landing/ProblemSolutionSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { LanguagesSection } from "@/components/landing/LanguagesSection";
import { KhataReportsShowcaseSection } from "@/components/landing/KhataReportsShowcaseSection";
import { MerchantsShowcaseSection } from "@/components/landing/MerchantsShowcaseSection";
import { MobileShowcaseSection } from "@/components/landing/MobileShowcaseSection";
import { SecuritySection } from "@/components/landing/SecuritySection";
import { InteractiveDemoSection } from "@/components/landing/InteractiveDemoSection";
import { FaqSection } from "@/components/landing/FaqSection";
import { Footer } from "@/components/landing/Footer";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white overflow-x-hidden">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ProblemSolutionSection />
        <FeaturesSection />
        <HowItWorksSection />
        <LanguagesSection />
        <KhataReportsShowcaseSection />
        <MerchantsShowcaseSection />
        <MobileShowcaseSection />
        <SecuritySection />
        <InteractiveDemoSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
