import type { Metadata } from "next";
import { buildPageMetadata, pageSeoConfig } from "@/lib/seo";
import { getBreadcrumbSchema, getServicesSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageBanner } from "@/components/layout/PageBanner";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { StrategySection } from "@/components/sections/StrategySection";
import { PageCtaStrip } from "@/components/sections/PageCtaStrip";

export const metadata: Metadata = buildPageMetadata(pageSeoConfig.services);

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <JsonLd data={getServicesSchema()} />

      <PageBanner
        pageKey="services"
        eyebrow="Applications & Services"
        title="CNC & VMC Machining Services for Precision Components"
        description="Dedicated job-work machining for automobile components, gate/check/globe/ball valve bodies, valve parts, pump components, and general industrial applications."
        currentLabel="Services"
      />
      <ServicesSection />
      <StrategySection />
      <PageCtaStrip
        pageKey="services"
        primaryHref="/contact"
        secondaryHref="/machinery"
      />
    </>
  );
}
