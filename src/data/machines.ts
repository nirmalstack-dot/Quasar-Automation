export interface MachineItem {
  id: string;
  name: string;
  category: "VMC Machining Center" | "Rotary Indexing" | "Power Conditioning" | "Metrology Equipment" | "Utility & Pneumatics";
  image: string;
  width: number;
  height: number;
  alt: string;
  shortRole: string;
  specs?: {
    xAxis?: string;
    yAxis?: string;
    zAxis?: string;
    capacityOrSize?: string;
  };
  highlights: string[];
}

export interface VmcSpecRow {
  machine: string;
  xMm: number;
  yMm: number;
  zMm: number;
}

export const machinesData: MachineItem[] = [
  {
    id: "feeler-vmp-40a",
    name: "FEELER VMP-40A",
    category: "VMC Machining Center",
    image: "/images/machinery/feeler-vmp-40a-quasar-automation.webp",
    width: 800,
    height: 754,
    alt: "FEELER VMP-40A vertical machining center installed at QUASAR AUTOMATION, Coimbatore",
    shortRole: "Primary Vertical Machining Center with 1000 × 520 × 505 mm axis travel",
    specs: {
      xAxis: "1000 mm",
      yAxis: "520 mm",
      zAxis: "505 mm",
    },
    highlights: [
      "X-Axis Travel: 1000 mm",
      "Y-Axis Travel: 520 mm",
      "Z-Axis Travel: 505 mm",
      "Precision CNC/VMC component machining",
    ],
  },
  {
    id: "global-vmc-800",
    name: "GLOBAL VMC 800",
    category: "VMC Machining Center",
    image: "/images/machinery/global-vmc-800-quasar-automation.webp",
    width: 1190,
    height: 1833,
    alt: "GLOBAL VMC 800 vertical machining center at QUASAR AUTOMATION, Coimbatore",
    shortRole: "Vertical Machining Center with 800 × 550 × 550 mm axis travel",
    specs: {
      xAxis: "800 mm",
      yAxis: "550 mm",
      zAxis: "550 mm",
    },
    highlights: [
      "X-Axis Travel: 800 mm",
      "Y-Axis Travel: 550 mm",
      "Z-Axis Travel: 550 mm",
      "Supports valve, pump & automobile batch work",
    ],
  },
  {
    id: "ucam-rotary-table",
    name: "UCAM 4th Axis Rotary Table, Ø250 mm",
    category: "Rotary Indexing",
    image: "/images/machinery/ucam-fourth-axis-rotary-table.webp",
    width: 834,
    height: 834,
    alt: "UCAM 4th Axis Rotary Table Ø250 mm used for multi-face VMC indexing at QUASAR AUTOMATION",
    shortRole: "Ø250 mm 4th-axis rotary indexing attachment for multi-face VMC operations",
    specs: {
      capacityOrSize: "Ø250 mm",
    },
    highlights: [
      "Table Diameter: Ø250 mm",
      "Enables multi-angle indexing on VMC setups",
      "Reduces secondary manual refixturing",
    ],
  },
  {
    id: "servo-stabilizer-45-kva",
    name: "45 KVA Servo Stabilizer",
    category: "Power Conditioning",
    image: "/images/machinery/servo-stabilizer-45-kva.webp",
    width: 552,
    height: 938,
    alt: "45 KVA Servo Voltage Stabilizer supporting VMC machinery power stability at QUASAR AUTOMATION",
    shortRole: "Dedicated voltage stabilization protecting CNC/VMC electronics and drives",
    specs: {
      capacityOrSize: "45 KVA",
    },
    highlights: [
      "Rated Capacity: 45 KVA",
      "Stabilizes 20 HP shop-floor electrical load",
      "Protects CNC spindle & servo controllers",
    ],
  },
  {
    id: "surface-table-bench-center",
    name: "Surface Table with Bench Center",
    category: "Metrology Equipment",
    image: "/images/machinery/surface-table-bench-center.webp",
    width: 1600,
    height: 900,
    alt: "SPT Metrology 1000 x 1000 x 150 mm granite Surface Table with Bench Center at QUASAR AUTOMATION",
    shortRole: "1000 × 1000 × 150 mm SPT Metrology reference table for dimensional inspection",
    specs: {
      capacityOrSize: "1000 × 1000 × 150 mm (SPT Metrology)",
    },
    highlights: [
      "Dimensions: 1000 × 1000 × 150 mm",
      "Make: SPT Metrology",
      "Supports runout, flatness & height-gauge inspection",
    ],
  },
  {
    id: "air-compressor-7-5hp",
    name: "7.5 HP Reciprocating Air Compressor",
    category: "Utility & Pneumatics",
    image: "/images/machinery/reciprocating-air-compressor-7-5hp.webp",
    width: 1280,
    height: 576,
    alt: "7.5 HP Madhura Reciprocating Air Compressor supplying shop-floor pneumatic air at QUASAR AUTOMATION",
    shortRole: "Shop-floor compressed air supply for VMC pneumatic systems and cleaning",
    specs: {
      capacityOrSize: "7.5 HP",
    },
    highlights: [
      "Motor Rating: 7.5 HP",
      "Continuous compressed air for VMC tool clamping & air blast",
      "Supports clean and organized shop operations",
    ],
  },
];

export const vmcSpecifications: VmcSpecRow[] = [
  {
    machine: "FEELER VMP-40A",
    xMm: 1000,
    yMm: 520,
    zMm: 505,
  },
  {
    machine: "GLOBAL VMC 800",
    xMm: 800,
    yMm: 550,
    zMm: 550,
  },
];
