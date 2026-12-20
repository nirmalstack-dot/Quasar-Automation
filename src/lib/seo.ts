import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export interface PageSeoInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
}

export function getAbsoluteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? siteConfig.url : `${siteConfig.url}${normalized}`;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  noIndex = false,
}: PageSeoInput): Metadata {
  const canonicalUrl = getAbsoluteUrl(path);
  const fullTitle =
    path === "/" ? title : `${title} | ${siteConfig.name}`;

  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonicalUrl,
      siteName: siteConfig.name,
      title: fullTitle,
      description,
      images: [
        {
          url: getAbsoluteUrl(siteConfig.ogImagePath),
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} — ${siteConfig.tagline} in Coimbatore`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [getAbsoluteUrl(siteConfig.ogImagePath)],
    },
  };
}

export const pageSeoConfig = {
  home: {
    title: "QUASAR AUTOMATION | CNC & VMC Job Work Specialist in Coimbatore",
    description:
      "QUASAR AUTOMATION is a Coimbatore-based manufacturer of precision engineering components and CNC & VMC job work specialist serving automobile, valve, pump and industrial sectors.",
    path: "/",
    keywords: [
      "CNC Job Work in Coimbatore",
      "VMC Job Work in Coimbatore",
      "Precision Engineering Components",
      "CNC Machining Services",
      "QUASAR AUTOMATION",
    ],
  },
  about: {
    title: "About Us — Precision Engineering Company in Coimbatore",
    description:
      "Learn about QUASAR AUTOMATION, led by proprietor M. Pandiaraj with 18 years of experience across Coimbatore and Malaysia, operating an 850 sq. ft. CNC & VMC facility in N.G.G.O. Colony, Coimbatore.",
    path: "/about",
    keywords: [
      "QUASAR AUTOMATION",
      "Precision Engineering Company in Coimbatore",
      "CNC VMC Job Work Specialist",
      "M. Pandiaraj",
    ],
  },
  services: {
    title: "Applications & Services — Automobile, Valve & Pump Machining",
    description:
      "Explore precision CNC and VMC machining services at QUASAR AUTOMATION for automobile components, gate/check/globe/ball valve bodies, valve parts, pump components and general industrial parts.",
    path: "/services",
    keywords: [
      "Automobile Component Machining",
      "Valve Body Machining",
      "Valve Parts Machining",
      "Pump Component Machining",
      "General Industrial Machining",
    ],
  },
  machinery: {
    title: "Machinery & Equipment — FEELER VMP-40A & GLOBAL VMC 800",
    description:
      "Inspect QUASAR AUTOMATION's shop-floor machinery: FEELER VMP-40A (1000×520×505 mm), GLOBAL VMC 800 (800×550×550 mm), UCAM 4th Axis Rotary Table Ø250 mm, 45 KVA Servo Stabilizer, Surface Table and 7.5 HP Air Compressor.",
    path: "/machinery",
    keywords: [
      "FEELER VMP-40A",
      "GLOBAL VMC 800",
      "VMC Machine Capabilities",
      "CNC Machinery and Equipment",
      "UCAM 4th Axis Rotary Table",
    ],
  },
  quality: {
    title: "Quality Assurance — 13 Precision Measuring Instruments",
    description:
      "View all 13 dimensional inspection and measuring instruments at QUASAR AUTOMATION, including DASQUA digital height gauge, calipers, outside micrometers, bore dial gauges, magnetic V block and SPT Metrology surface table.",
    path: "/quality",
    keywords: [
      "Measuring Instruments",
      "Quality Inspection Equipment",
      "Dimensional Measurement Instruments",
      "DASQUA Measuring Tools Coimbatore",
    ],
  },
  team: {
    title: "Our Team & Workforce — Experienced CNC & VMC Specialists",
    description:
      "Meet the skilled workforce at QUASAR AUTOMATION led by D.M.E.-qualified VMC programmer and setter M. PandiaRaj alongside experienced technicians and CNC/VMC operators in Coimbatore.",
    path: "/team",
    keywords: [
      "QUASAR AUTOMATION Team",
      "CNC VMC Technical Workforce",
      "VMC Programmer Coimbatore",
    ],
  },
  contact: {
    title: "Contact Us — CNC & VMC Job Work Enquiries in Coimbatore",
    description:
      "Contact QUASAR AUTOMATION at N.G.G.O. Colony Industrial Area, Coimbatore – 641022 for precision CNC and VMC job-work enquiries. Call +91 63809 55499 or +91 77081 12689.",
    path: "/contact",
    keywords: [
      "QUASAR AUTOMATION Coimbatore",
      "CNC Job Work Contact",
      "Precision Engineering Coimbatore",
    ],
  },
} satisfies Record<string, PageSeoInput>;
