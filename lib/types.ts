export type Stat = {
  label: string;
  value: number;
  suffix?: string;
};

export type NavItem = {
  label: string;
  href: string;
};

export type GalleryItem = {
  title: string;
  image: string;
  category: string;
};

export type StorePart = {
  id: string;
  name: string;
  category: "Valves" | "PLC Systems" | "Pneumatic Cylinders";
  summary: string;
  image: string;
  specs: string[];
};
