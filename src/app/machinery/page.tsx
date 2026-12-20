import type { Metadata } from "next";
import { buildPageMetadata, pageSeoConfig } from "@/lib/seo";
import { getBreadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageBanner } from "@/components/layout/PageBanner";
import { MachinerySection } from "@/components/sections/MachinerySection";
import { InfrastructureSection } from "@/components/sections/InfrastructureSection";
import { PageCtaStrip } from "@/components/sections/PageCtaStrip";

export const metadata: Metadata = buildPageMetadata(pageSeoConfig.machinery);

export default function MachineryPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Machinery", path: "/machinery" },
        ])}
      />

      <PageBanner
        pageKey="machinery"
        eyebrow="Machinery & Equipment"
        title="FEELER VMP-40A, GLOBAL VMC 800 & Shop-Floor Assets"
        description="Inspect actual company photographs and verified X/Y/Z axis travel specifications of our Vertical Machining Centers, 4th-axis rotary table, power stabilizer, surface table, and compressor."
        currentLabel="Machinery"
      />
      <MachinerySection />
      <InfrastructureSection />
      <PageCtaStrip pageKey="machinery" primaryHref="/quality" />
    </>
  );
}
