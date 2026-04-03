export type Product = {
  slug: string;
  name: string;
  category: "PET Blowing Machine" | "Bottle Die" | "Machine Part";
  summary: string;
  heroImage: string;
  technicalSpecs: Record<string, string>;
  useCases: string[];
};

export const products: Product[] = [
  {
    slug: "ultra-blow-x6",
    name: "UltraBlow X6",
    category: "PET Blowing Machine",
    summary:
      "Fully automatic 6-cavity PET blowing machine engineered for high-speed beverage bottling lines.",
    heroImage: "/images/blowing-machine.svg",
    technicalSpecs: {
      Cavities: "6",
      "Output Capacity": "8,500 bottles/hour",
      "Bottle Volume Range": "200 ml to 2 L",
      "Power Consumption": "38 kW",
      "Air Pressure": "30 bar",
      Automation: "Servo driven PLC with HMI",
    },
    useCases: [
      "Mineral water bottling",
      "Carbonated beverage production",
      "Large FMCG packaging facilities",
    ],
  },
  {
    slug: "eco-blow-s4",
    name: "EcoBlow S4",
    category: "PET Blowing Machine",
    summary:
      "Energy-efficient 4-cavity machine suited for pharmaceutical and cosmetics-grade PET containers.",
    heroImage: "/images/machine-grid.svg",
    technicalSpecs: {
      Cavities: "4",
      "Output Capacity": "5,400 bottles/hour",
      "Bottle Volume Range": "100 ml to 1.5 L",
      "Power Consumption": "26 kW",
      Automation: "Closed-loop precision heating",
      Materials: "PET, RPET blends",
    },
    useCases: [
      "Pharma bottle production",
      "Cosmetic container manufacturing",
      "Mid-scale packaging plants",
    ],
  },
  {
    slug: "micro-neck-die-28mm",
    name: "Micro Neck Die 28 mm",
    category: "Bottle Die",
    summary:
      "High-tolerance die for 28 mm neck finish with mirror-polished cavities and extended lifecycle.",
    heroImage: "/images/die-process.svg",
    technicalSpecs: {
      Material: "H13 tool steel",
      Tolerance: "+/-0.005 mm",
      "Heat Treatment": "Vacuum hardening",
      "Surface Finish": "Ra 0.2",
      Lifecycle: "1.2M+ cycles",
      "Lead Time": "12 business days",
    },
    useCases: [
      "Premium bottled water",
      "Edible oil bottles",
      "Thread consistency-critical lines",
    ],
  },
  {
    slug: "wide-mouth-die-45mm",
    name: "Wide Mouth Die 45 mm",
    category: "Bottle Die",
    summary:
      "Custom wide-mouth die designed for hotel amenities and cosmetic jar-style PET packaging.",
    heroImage: "/images/custom-bottle.svg",
    technicalSpecs: {
      Material: "P20 alloy steel",
      Tolerance: "+/-0.008 mm",
      Cavities: "2 or 4",
      "Cooling Channels": "Optimized spiral",
      "Surface Finish": "Electro-polished",
      Lifecycle: "900K+ cycles",
    },
    useCases: [
      "Hospitality amenities",
      "Cosmetic and wellness brands",
      "Premium FMCG packaging",
    ],
  },
  {
    slug: "smartflow-pneumatic-valve",
    name: "SmartFlow Pneumatic Valve",
    category: "Machine Part",
    summary:
      "Industrial-grade pneumatic valve for high-cycle machine operations with leak-safe sealing.",
    heroImage: "/images/parts-suite.svg",
    technicalSpecs: {
      "Operating Pressure": "0.15 to 0.8 MPa",
      Material: "Anodized aluminum + NBR seals",
      Port: "G1/4",
      "Switching Time": "< 20 ms",
      Lifecycle: "10M cycles",
      Warranty: "18 months",
    },
    useCases: [
      "Blow molding lines",
      "Conveyor automation",
      "Plant retrofitting",
    ],
  },
  {
    slug: "controlcore-plc-300",
    name: "ControlCore PLC 300",
    category: "Machine Part",
    summary:
      "Compact industrial PLC system for synchronized heating, blowing, and conveyor control.",
    heroImage: "/images/contact-grid.svg",
    technicalSpecs: {
      CPU: "32-bit industrial",
      "I/O Capacity": "128 digital / 32 analog",
      Protocols: "Modbus, EtherNet/IP",
      Storage: "16 GB industrial flash",
      Certification: "CE, RoHS",
      Mounting: "DIN rail",
    },
    useCases: [
      "Machine retrofits",
      "Greenfield line commissioning",
      "Centralized plant monitoring",
    ],
  },
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}
