import type { Metadata } from "next";
import { buildPageMetadata, pageSeoConfig } from "@/lib/seo";
import { getBreadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageBanner } from "@/components/layout/PageBanner";
import { TeamSection } from "@/components/sections/TeamSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { PageCtaStrip } from "@/components/sections/PageCtaStrip";

export const metadata: Metadata = buildPageMetadata(pageSeoConfig.team);

export default function TeamPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Our Team", path: "/team" },
        ])}
      />

      <PageBanner
        pageKey="team"
        eyebrow="Workforce & Leadership"
        title="QUASAR AUTOMATION Technical Team"
        description="A dedicated workforce of D.M.E. and I.T.I. qualified VMC programmers, setters, technicians, and operators led by proprietor M. PandiaRaj."
        currentLabel="Our Team"
      />
      <TeamSection />
      <AboutSection isStandalonePage />
      <PageCtaStrip pageKey="team" primaryHref="/contact" />
    </>
  );
}
