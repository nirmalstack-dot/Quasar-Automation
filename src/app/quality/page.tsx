import type { Metadata } from "next";
import { buildPageMetadata, pageSeoConfig } from "@/lib/seo";
import { getBreadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageBanner } from "@/components/layout/PageBanner";
import { QualitySection } from "@/components/sections/QualitySection";
import { StrategySection } from "@/components/sections/StrategySection";
import { PageCtaStrip } from "@/components/sections/PageCtaStrip";

export const metadata: Metadata = buildPageMetadata(pageSeoConfig.quality);

export default function QualityPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Quality", path: "/quality" },
        ])}
      />

      <PageBanner
        pageKey="quality"
        eyebrow="Quality Assurance"
        title="Dimensional Measurement & Inspection Instruments"
        description="Search and filter all 13 measuring instruments from DASQUA and SPT Metrology supporting component inspection and consistent quality checks at QUASAR AUTOMATION."
        currentLabel="Quality"
      />
      <QualitySection />
      <StrategySection />
      <PageCtaStrip pageKey="quality" primaryHref="/contact" />
    </>
  );
}
