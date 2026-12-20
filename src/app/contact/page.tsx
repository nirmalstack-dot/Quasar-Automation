import type { Metadata } from "next";
import { buildPageMetadata, pageSeoConfig } from "@/lib/seo";
import { getBreadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageBanner } from "@/components/layout/PageBanner";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = buildPageMetadata(pageSeoConfig.contact);

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />

      <PageBanner
        pageKey="contact"
        eyebrow="Contact & Location"
        title="Contact QUASAR AUTOMATION — Coimbatore"
        description="Connect with our CNC & VMC job-work facility at SF No. 233/7B, SM Nagar, Site No. 62, Sri Mahalakshmipuram, Industrial Area, N.G.G.O. Colony, Coimbatore – 641022."
        currentLabel="Contact"
      />
      <ContactSection />
    </>
  );
}
