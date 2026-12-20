export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  detailedSummary: string;
  applications: string[];
  iconName: "car" | "gauge" | "settings" | "droplets" | "factory";
  machiningFocus: string;
}

export const servicesData: ServiceItem[] = [
  {
    id: "automobile-components",
    slug: "automobile-components",
    title: "Automobile Components",
    shortDescription: "Precision machining for automobile components.",
    detailedSummary:
      "CNC and VMC machining for precision automobile components manufactured to customer-specific drawings and dimensional requirements across small- to medium-quantity batch orders.",
    applications: [
      "Precision CNC & VMC milling operations",
      "4th-axis rotary indexing machining support",
      "Dimensional verification with digital height gauge, micrometers & bore gauges",
    ],
    iconName: "car",
    machiningFocus: "VMC Milling & Multi-Face Indexing",
  },
  {
    id: "valve-bodies",
    slug: "valve-bodies",
    title: "Valve Bodies",
    shortDescription: "Gate, check, globe and ball valve bodies.",
    detailedSummary:
      "Dedicated precision machining for gate, check, globe, and ball valve bodies requiring accurate bore alignment, flange facing, and repeatable geometry.",
    applications: [
      "Gate valve bodies",
      "Check valve bodies",
      "Globe valve bodies",
      "Ball valve bodies",
    ],
    iconName: "gauge",
    machiningFocus: "Bore Alignment & Multi-Axis Valve Body Machining",
  },
  {
    id: "valve-parts",
    slug: "valve-parts",
    title: "Valve Parts",
    shortDescription: "Adapter, bonnet, wedge, yoke and lander.",
    detailedSummary:
      "Precision-machined mating sub-assemblies and structural valve hardware produced for industrial valve manufacturers in and around Coimbatore.",
    applications: [
      "Adapters",
      "Bonnets",
      "Wedges",
      "Yokes",
      "Landers",
    ],
    iconName: "settings",
    machiningFocus: "Mating Surfaces, Threading & Precision Profiling",
  },
  {
    id: "pump-components",
    slug: "pump-components",
    title: "Pump Components",
    shortDescription: "All types of pump components.",
    detailedSummary:
      "Precision machining for all types of pump components supporting Coimbatore's pump manufacturing ecosystem with consistent quality checks and weekly delivery schedules.",
    applications: [
      "Pump housings, brackets & covers",
      "Concentric bore & mounting face machining",
      "Small- to medium-batch job work execution",
    ],
    iconName: "droplets",
    machiningFocus: "Concentric Boring & Face Milling",
  },
  {
    id: "general-industrial",
    slug: "general-industrial",
    title: "General Industrial",
    shortDescription: "General industrial precision machining.",
    detailedSummary:
      "Flexible CNC and VMC job-work machining for custom industrial brackets, blocks, fixtures, and engineering assemblies tailored to client technical specifications.",
    applications: [
      "Custom engineered blocks & mounting plates",
      "Prototype & recurring weekly batch production",
      "Finished component packing & quality verification",
    ],
    iconName: "factory",
    machiningFocus: "Custom Technical Drawing Execution",
  },
];
