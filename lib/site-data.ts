import type { GalleryItem, NavItem, Stat, StorePart } from "@/lib/types";

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Industries", href: "/industries-served" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const serviceLinks: NavItem[] = [
  { label: "PET Blowing Machines", href: "/pet-blowing-machines" },
  { label: "Bottle Die Manufacturing", href: "/bottle-die-manufacturing" },
  { label: "PET Bottle Manufacturing", href: "/pet-bottle-manufacturing" },
  { label: "Machine Parts Store", href: "/machine-parts-store" },
  { label: "Custom Bottle Design", href: "/custom-bottle-design" },
];

export const homepageStats: Stat[] = [
  { label: "Years of Engineering", value: 18, suffix: "+" },
  { label: "Global Clients", value: 460, suffix: "+" },
  { label: "Machines Delivered", value: 1200, suffix: "+" },
  { label: "Factory Uptime", value: 99, suffix: "%" },
];

export const serviceOverview = [
  {
    title: "PET Blowing Machine Manufacturing",
    description:
      "Servo-driven, precision-controlled systems for high-efficiency PET bottle output.",
    href: "/pet-blowing-machines",
  },
  {
    title: "Bottle Die Manufacturing",
    description:
      "Custom die tooling with micron-level tolerances and superior cycle durability.",
    href: "/bottle-die-manufacturing",
  },
  {
    title: "PET Bottle Manufacturing",
    description:
      "Multi-segment production for beverage, pharma, cosmetic, and industrial packaging.",
    href: "/pet-bottle-manufacturing",
  },
  {
    title: "Industrial Machine Parts",
    description:
      "Valves, PLC systems, and cylinders selected for uptime and easy integration.",
    href: "/machine-parts-store",
  },
  {
    title: "Custom Bottle Design",
    description:
      "End-to-end bottle concepting for hotels, FMCG brands, and enterprise clients.",
    href: "/custom-bottle-design",
  },
];

export const testimonials = [
  {
    quote:
      "Their PET blowing lines brought our rejection rate under 0.8% while increasing output by 34%.",
    author: "Operations Head, AquaPrime Beverages",
  },
  {
    quote:
      "The die precision and technical support are exceptional. We launched 3 SKUs in one quarter.",
    author: "Packaging Director, Luma Cosmetics",
  },
  {
    quote:
      "Fast commissioning, reliable spare parts, and clean automation architecture. Highly dependable partner.",
    author: "Plant Manager, Veda PharmaPack",
  },
];

export const industryCards = [
  {
    title: "Hotels",
    subtitle: "Premium amenity bottle programs",
    description:
      "Signature PET bottles and in-room packaging solutions with luxury-grade finishing.",
  },
  {
    title: "Beverage Companies",
    subtitle: "High-speed bottling workflows",
    description:
      "Scalable preform-to-bottle production with strict neck and wall-thickness consistency.",
  },
  {
    title: "Pharmaceuticals",
    subtitle: "Regulated process controls",
    description:
      "Traceable production, contamination-safe handling, and dimensional validation at every batch.",
  },
  {
    title: "Cosmetics",
    subtitle: "Brand-forward bottle aesthetics",
    description:
      "Distinctive silhouettes, tactile finishes, and closure-fit precision for premium SKUs.",
  },
  {
    title: "Industrial Packaging",
    subtitle: "Durable and application-specific",
    description:
      "Chemical-resistant PET and rugged form factors for transport and heavy-use conditions.",
  },
];

export const storeParts: StorePart[] = [
  {
    id: "part-valve-01",
    name: "SmartFlow Valve V2",
    category: "Valves",
    summary: "Fast-response solenoid valve for pneumatic control circuits.",
    image: "/images/parts-suite.svg",
    specs: ["24V DC", "IP65", "< 20ms response"],
  },
  {
    id: "part-valve-02",
    name: "AirReg Control Valve",
    category: "Valves",
    summary: "Fine-pressure control valve with stable flow under high-cycle conditions.",
    image: "/images/parts-suite.svg",
    specs: ["0-10 bar", "Brass body", "High-cycle seal"],
  },
  {
    id: "part-plc-01",
    name: "ControlCore PLC 300",
    category: "PLC Systems",
    summary: "Programmable controller for blow line synchronization and diagnostics.",
    image: "/images/contact-grid.svg",
    specs: ["128 I/O", "Modbus", "DIN rail"],
  },
  {
    id: "part-plc-02",
    name: "FactoryLogic HMI Kit",
    category: "PLC Systems",
    summary: "Touch-based HMI + PLC stack for monitoring, alarm management, and control.",
    image: "/images/contact-grid.svg",
    specs: ["10.1in HMI", "Ethernet", "Recipe storage"],
  },
  {
    id: "part-cylinder-01",
    name: "PneuDrive Cylinder C50",
    category: "Pneumatic Cylinders",
    summary: "Long-life actuator cylinder for repetitive mold and transfer motions.",
    image: "/images/machine-grid.svg",
    specs: ["50 mm bore", "Magnetic piston", "Low friction seals"],
  },
  {
    id: "part-cylinder-02",
    name: "PneuDrive Cylinder C80",
    category: "Pneumatic Cylinders",
    summary: "Heavy-duty cylinder for high-load industrial handling systems.",
    image: "/images/machine-grid.svg",
    specs: ["80 mm bore", "Dual cushioning", "Corrosion resistant"],
  },
];

export const galleryItems: GalleryItem[] = [
  {
    title: "Automated PET Blowing Cell",
    image: "/images/blowing-machine.svg",
    category: "Machines",
  },
  {
    title: "Die Calibration Bench",
    image: "/images/die-process.svg",
    category: "Factory",
  },
  {
    title: "Hotel Amenity Custom Bottle",
    image: "/images/custom-bottle.svg",
    category: "Custom Design",
  },
  {
    title: "Industrial Spare Parts Suite",
    image: "/images/parts-suite.svg",
    category: "Machine Parts",
  },
  {
    title: "Blow Line Command Center",
    image: "/images/contact-grid.svg",
    category: "Automation",
  },
  {
    title: "Production Hall Overview",
    image: "/images/machine-grid.svg",
    category: "Factory",
  },
];
