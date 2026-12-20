export interface CompanyStat {
  id: string;
  value: number;
  suffix?: string;
  label: string;
  detail: string;
}

export interface InfrastructureItem {
  id: string;
  title: string;
  description: string;
  metric: string;
}

export const companyData = {
  headline: "PRECISION ENGINEERING.\nPOWERED BY EXPERTISE.",
  heroSupportingText:
    "Precision machining solutions for automobile, valve, pump and general industrial applications.",
  introduction:
    "QUASAR AUTOMATION is a Coimbatore-based precision engineering and CNC/VMC job-work business. Proprietor M. Pandiaraj brings extensive experience in precision component manufacturing and machining operations. The business currently serves job orders in and around Coimbatore and is expanding into its own CNC component manufacturing activities.",
  overview: {
    businessName: "QUASAR AUTOMATION",
    proprietor: "M. PANDIARAJ",
    location: "N.G.G.O. Colony Industrial Area, Coimbatore – 641022",
    previousExperience: [
      {
        company: "Moreind Automation Pvt Ltd, Coimbatore",
        region: "Coimbatore, India",
      },
      {
        company: "Elemac Precision Engineering, Malaysia",
        region: "Malaysia",
      },
      {
        company: "UWC Perhad, Malaysia",
        region: "Malaysia",
      },
      {
        company: "Bakgiyam Engineering Works, Coimbatore",
        region: "Coimbatore, India",
      },
    ],
  },
  stats: [
    {
      id: "experience",
      value: 18,
      suffix: " Years",
      label: "Proprietor's Experience",
      detail: "Hands-on CNC/VMC programming, setting & precision machining",
    },
    {
      id: "machines",
      value: 2,
      suffix: "",
      label: "VMC Machines",
      detail: "FEELER VMP-40A & GLOBAL VMC 800 Vertical Machining Centers",
    },
    {
      id: "facility",
      value: 850,
      suffix: " Sq. Ft.",
      label: "Industrial Building",
      detail: "Dedicated shop-floor facility at N.G.G.O. Colony Industrial Area",
    },
    {
      id: "power",
      value: 20,
      suffix: " HP",
      label: "Power Connection",
      detail: "Industrial electrical supply backed by 45 KVA servo stabilizer",
    },
  ] satisfies CompanyStat[],
  infrastructure: [
    {
      id: "building",
      title: "Dedicated Industrial Building",
      description: "850 sq. ft. industrial building under Quasar Automation",
      metric: "850 Sq. Ft.",
    },
    {
      id: "power",
      title: "Industrial Power Supply",
      description: "20 HP industrial electrical connection",
      metric: "20 HP",
    },
    {
      id: "water",
      title: "Dual Water Supply",
      description: "Borewell and Panchayat dual water-line connection",
      metric: "Dual Line",
    },
    {
      id: "connectivity",
      title: "Highway Connectivity",
      description: "Well-connected to local and national highways",
      metric: "NH Access",
    },
  ] satisfies InfrastructureItem[],
  strategicLocation:
    "Located in Coimbatore’s industrial hub, Tamil Nadu, approximately 15 km from Coimbatore International Airport and close to the National Highway network, supporting convenient logistics and connectivity.",
  strategy: {
    pillars: [
      "Targeting small- to medium-quantity orders",
      "Focus on cost-effective, high-output precision manufacturing",
      "Skilled workforce and experienced management",
      "Clean and organized workspace",
      "Consistent customer delivery",
    ],
    qualityPolicy:
      "Delivering complete customer satisfaction by providing high-quality, reliable and cost-effective engineering solutions on time – every time.",
    currentJobOrders: [
      {
        name: "Moreind Automation Pvt Ltd",
        location: "Coimbatore",
      },
      {
        name: "SAIN Industry",
        location: "Coimbatore",
      },
    ],
    operationsSummary:
      "Small- to medium-quantity job orders in and around the Coimbatore region are handled on a weekly schedule, meeting customer-specific technical requirements, maintaining a clean and safe working environment, and packing and delivering finished components to quality and quantity requirements.",
  },
} as const;
