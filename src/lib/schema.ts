import { siteConfig } from "@/config/site";
import { servicesData } from "@/data/services";
import { getAbsoluteUrl } from "@/lib/seo";

const ORGANIZATION_ID = `${siteConfig.url}/#organization`;
const LOCAL_BUSINESS_ID = `${siteConfig.url}/#localbusiness`;
const WEBSITE_ID = `${siteConfig.url}/#website`;

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: siteConfig.business.legalName,
    url: siteConfig.url,
    logo: {
      "@type": "ImageObject",
      url: getAbsoluteUrl(siteConfig.logoPath),
    },
    email: siteConfig.business.email,
    telephone: siteConfig.business.phones[0].display,
    founder: {
      "@type": "Person",
      name: "M. Pandiaraj",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.business.address.streetAddress,
      addressLocality: siteConfig.business.address.locality,
      addressRegion: siteConfig.business.address.region,
      postalCode: siteConfig.business.address.postalCode,
      addressCountry: siteConfig.business.address.countryCode,
    },
    taxID: siteConfig.business.gst,
    ...(siteConfig.socialProfiles.length > 0
      ? { sameAs: siteConfig.socialProfiles }
      : {}),
  };
}

export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": LOCAL_BUSINESS_ID,
    name: siteConfig.business.legalName,
    description: siteConfig.description,
    url: siteConfig.url,
    image: getAbsoluteUrl(siteConfig.ogImagePath),
    logo: getAbsoluteUrl(siteConfig.logoPath),
    telephone: siteConfig.business.phones.map((p) => p.display),
    email: siteConfig.business.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.business.address.streetAddress,
      addressLocality: siteConfig.business.address.locality,
      addressRegion: siteConfig.business.address.region,
      postalCode: siteConfig.business.address.postalCode,
      addressCountry: siteConfig.business.address.countryCode,
    },
    areaServed: {
      "@type": "City",
      name: "Coimbatore",
    },
    parentOrganization: {
      "@id": ORGANIZATION_ID,
    },
  };
}

export function getWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: siteConfig.name,
    url: siteConfig.url,
    publisher: {
      "@id": ORGANIZATION_ID,
    },
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function getBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: getAbsoluteUrl(item.path),
    })),
  };
}

export function getServicesSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "CNC & VMC Precision Machining Services",
    itemListElement: servicesData.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.title,
        description: service.shortDescription,
        provider: {
          "@id": ORGANIZATION_ID,
        },
        areaServed: {
          "@type": "City",
          name: "Coimbatore",
        },
      },
    })),
  };
}
