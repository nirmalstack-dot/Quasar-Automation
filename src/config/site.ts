export const siteConfig = {
  name: "QUASAR AUTOMATION",
  shortName: "Quasar Automation",
  tagline: "Manufacturer of Precision Engineering Components",
  specialization: "CNC & VMC Job Work Specialist",
  description:
    "Coimbatore-based precision engineering and CNC/VMC job-work specialist led by M. Pandiaraj, manufacturing automobile, valve, pump and general industrial components.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://quasarautomation.in").replace(/\/$/, ""),
  logoPath: "/images/company/quasar-logo.svg",
  ogImagePath: "/images/company/og-image.png",
  profilePdfPath: "/docs/quasar-automation-company-profile.pdf",
  business: {
    legalName: "QUASAR AUTOMATION",
    proprietor: "M. PANDIARAJ",
    gst: "33AABFQ3072D1ZQ",
    bank: "Union Bank of India, Peelamedu Branch",
    email: "quasarautomation0731@gmail.com",
    phones: [
      {
        display: "+91 63809 55499",
        href: "tel:+916380955499",
        whatsapp: "916380955499",
      },
      {
        display: "+91 77081 12689",
        href: "tel:+917708112689",
        whatsapp: "917708112689",
      },
    ],
    address: {
      streetAddress:
        "SF No. 233/7B, SM Nagar, Site No. 62, Sri Mahalakshmipuram, Industrial Area, N.G.G.O. Colony",
      locality: "Coimbatore",
      region: "Tamil Nadu",
      postalCode: "641022",
      countryCode: "IN",
      countryName: "India",
      full: "SF No. 233/7B, SM Nagar, Site No. 62, Sri Mahalakshmipuram, Industrial Area, N.G.G.O. Colony, Coimbatore – 641022, Tamil Nadu, India",
      overviewShort: "N.G.G.O. Colony Industrial Area, Coimbatore – 641022",
      mapsQueryUrl:
        "https://www.google.com/maps/search/?api=1&query=SF+No.+233%2F7B%2C+SM+Nagar%2C+Site+No.+62%2C+Sri+Mahalakshmipuram%2C+Industrial+Area%2C+N.G.G.O.+Colony%2C+Coimbatore+641022",
    },
  },
  navItems: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Machinery", href: "/machinery" },
    { label: "Quality", href: "/quality" },
    { label: "Our Team", href: "/team" },
    { label: "Contact", href: "/contact" },
  ],
  socialProfiles: [] as string[],
} as const;
