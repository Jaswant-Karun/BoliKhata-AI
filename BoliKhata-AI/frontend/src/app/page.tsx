import { Navbar } from "@/components/landing/Navbar";
import { HeroSection } from "@/components/landing/HeroSection";
import { ProblemSolutionSection } from "@/components/landing/ProblemSolutionSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { InteractiveDemoSection } from "@/components/landing/InteractiveDemoSection";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { TrustLoopShowcaseSection } from "@/components/landing/TrustLoopShowcaseSection";
import { KhataReportsShowcaseSection } from "@/components/landing/KhataReportsShowcaseSection";
import { LanguagesSection } from "@/components/landing/LanguagesSection";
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
        <ProblemSolutionSection />
        <FeaturesSection />
        <InteractiveDemoSection />
        <HowItWorksSection />
        <TrustLoopShowcaseSection />
        <KhataReportsShowcaseSection />
        <LanguagesSection />
        <MobileShowcaseSection />
        <SecuritySection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
