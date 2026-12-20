import type { Metadata } from "next";
import { buildPageMetadata, pageSeoConfig } from "@/lib/seo";
import { getBreadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageBanner } from "@/components/layout/PageBanner";
import { AboutSection } from "@/components/sections/AboutSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { InfrastructureSection } from "@/components/sections/InfrastructureSection";
import { StrategySection } from "@/components/sections/StrategySection";
import { PageCtaStrip } from "@/components/sections/PageCtaStrip";

export const metadata: Metadata = buildPageMetadata(pageSeoConfig.about);

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <PageBanner
        pageKey="about"
        eyebrow="About QUASAR AUTOMATION"
        title="Precision Engineering Company in Coimbatore"
        description="Led by proprietor M. Pandiaraj, QUASAR AUTOMATION delivers specialized CNC and VMC job-work machining from N.G.G.O. Colony Industrial Area, Coimbatore – 641022."
        currentLabel="About"
      />
      <StatsSection />
      <AboutSection isStandalonePage />
      <InfrastructureSection />
      <StrategySection />
      <PageCtaStrip
        pageKey="about"
        primaryHref="/team"
        secondaryHref="/machinery"
      />
    </>
  );
}
