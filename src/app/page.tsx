import type { Metadata } from "next";
import { buildPageMetadata, pageSeoConfig } from "@/lib/seo";
import { HeroSection } from "@/components/sections/HeroSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { MachinerySection } from "@/components/sections/MachinerySection";
import { QualitySection } from "@/components/sections/QualitySection";
import { TeamSection } from "@/components/sections/TeamSection";
import { InfrastructureSection } from "@/components/sections/InfrastructureSection";
import { StrategySection } from "@/components/sections/StrategySection";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = buildPageMetadata(pageSeoConfig.home);

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <AboutSection />
      <ServicesSection />
      <MachinerySection />
      <QualitySection />
      <TeamSection />
      <InfrastructureSection />
      <StrategySection />
      <ContactSection />
    </>
  );
}
