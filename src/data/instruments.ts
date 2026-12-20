export type InstrumentCategory =
  | "Height & Surface Reference"
  | "Calipers"
  | "Outside Micrometers"
  | "Bore Dial Gauges"
  | "Workholding & Alignment";

export interface MeasuringInstrument {
  no: number;
  instrument: string;
  rangeOrSize: string;
  make: string;
  qty: number;
  category: InstrumentCategory;
}

export const instrumentsData: MeasuringInstrument[] = [
  {
    no: 1,
    instrument: "Double-Beam Digital Height Gauge",
    rangeOrSize: "0–600 mm",
    make: "DASQUA",
    qty: 1,
    category: "Height & Surface Reference",
  },
  {
    no: 2,
    instrument: "Surface Table with Bench Center",
    rangeOrSize: "1000 × 1000 × 150 mm",
    make: "SPT Metrology",
    qty: 1,
    category: "Height & Surface Reference",
  },
  {
    no: 3,
    instrument: "Digital Vernier Caliper",
    rangeOrSize: "0–150 mm",
    make: "DASQUA",
    qty: 1,
    category: "Calipers",
  },
  {
    no: 4,
    instrument: "Vernier Caliper",
    rangeOrSize: "0–300 mm",
    make: "DASQUA",
    qty: 1,
    category: "Calipers",
  },
  {
    no: 5,
    instrument: "Vernier Caliper",
    rangeOrSize: "0–150 mm",
    make: "DASQUA",
    qty: 1,
    category: "Calipers",
  },
  {
    no: 6,
    instrument: "Outside Micrometer",
    rangeOrSize: "50–75 mm",
    make: "DASQUA",
    qty: 1,
    category: "Outside Micrometers",
  },
  {
    no: 7,
    instrument: "Outside Micrometer",
    rangeOrSize: "0–25 mm",
    make: "DASQUA",
    qty: 1,
    category: "Outside Micrometers",
  },
  {
    no: 8,
    instrument: "Outside Micrometer",
    rangeOrSize: "25–50 mm",
    make: "DASQUA",
    qty: 1,
    category: "Outside Micrometers",
  },
  {
    no: 9,
    instrument: "Bore Dial Gauge",
    rangeOrSize: "10–18 mm",
    make: "DASQUA",
    qty: 1,
    category: "Bore Dial Gauges",
  },
  {
    no: 10,
    instrument: "Bore Dial Gauge",
    rangeOrSize: "18–32 mm",
    make: "DASQUA",
    qty: 1,
    category: "Bore Dial Gauges",
  },
  {
    no: 11,
    instrument: "Bore Dial Gauge",
    rangeOrSize: "32–65 mm",
    make: "DASQUA",
    qty: 1,
    category: "Bore Dial Gauges",
  },
  {
    no: 12,
    instrument: "Bore Dial Gauge",
    rangeOrSize: "65–150 mm",
    make: "DASQUA",
    qty: 1,
    category: "Bore Dial Gauges",
  },
  {
    no: 13,
    instrument: "Magnetic V Block",
    rangeOrSize: "150 × 150 mm",
    make: "DASQUA",
    qty: 1,
    category: "Workholding & Alignment",
  },
];

export const instrumentCategories: ("All" | InstrumentCategory)[] = [
  "All",
  "Height & Surface Reference",
  "Calipers",
  "Outside Micrometers",
  "Bore Dial Gauges",
  "Workholding & Alignment",
];
