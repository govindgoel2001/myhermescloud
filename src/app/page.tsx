import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { FullHermesPower } from "@/components/FullHermesPower";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { ComparisonSection } from "@/components/ComparisonSection";
import { WhatCanDoSection } from "@/components/WhatCanDoSection";
import { PrivacySection } from "@/components/PrivacySection";
import { SetupSection } from "@/components/SetupSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { DownloadSection } from "@/components/DownloadSection";
import { ConnectedAppsSection } from "@/components/ConnectedAppsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { FaqSection } from "@/components/FaqSection";
import { CtaSection } from "@/components/CtaSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <FullHermesPower />
        <TestimonialsSection />
        <ComparisonSection />
        <WhatCanDoSection />
        <PrivacySection />
        <SetupSection />
        <HowItWorksSection />
        <FeaturesSection />
        <DownloadSection />
        <ConnectedAppsSection />
        <SkillsSection />
        <FaqSection />
        <CtaSection />
        <Footer />
      </main>
    </>
  );
}
