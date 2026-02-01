// Pricing data for Expert Mover

export interface PricingTier {
  id: string;
  title: string;
  subtitle: string;
  priceFrom: number;
  priceUnit: string;
  features: string[];
  isCustom?: boolean;
  isPopular?: boolean;
}

export const pricingTiers: PricingTier[] = [
  {
    id: "studio",
    title: "Studio / 1 BHK",
    subtitle: "Perfect for small apartments",
    priceFrom: 650,
    priceUnit: "AED",
    features: [
      "Professional packing",
      "Loading & unloading",
      "Transport",
      "Basic insurance",
    ],
    isPopular: false,
  },
  {
    id: "2-3bhk",
    title: "2-3 BHK",
    subtitle: "Most common apartment size",
    priceFrom: 1350,
    priceUnit: "AED",
    features: [
      "Professional packing",
      "Loading & unloading",
      "Transport",
      "Full insurance coverage",
      "Furniture disassembly",
    ],
    isPopular: true,
  },
  {
    id: "villa",
    title: "Villa Moves",
    subtitle: "Large homes & villas",
    priceFrom: 2350,
    priceUnit: "AED",
    features: [
      "Premium packing materials",
      "Full furniture handling",
      "Multiple trips if needed",
      "Comprehensive insurance",
      "Priority scheduling",
    ],
    isPopular: false,
  },
  {
    id: "office",
    title: "Office Moves",
    subtitle: "Business & corporate",
    priceFrom: 0,
    priceUnit: "Custom Quote",
    features: [
      "After-hours moving",
      "IT equipment handling",
      "Minimal downtime",
      "Project management",
      "Full insurance",
    ],
    isCustom: true,
  },
];

export const packageTiers: PricingTier[] = [
  {
    id: "economy",
    title: "Economy",
    subtitle: "Basic moving essentials",
    priceFrom: 1000,
    priceUnit: "AED",
    features: [
      "Boxes for packing",
      "Tape for furniture",
      "Tape for fragile items",
      "Trolley for moving",
    ],
  },
  {
    id: "standard",
    title: "Standard",
    subtitle: "Most popular package",
    priceFrom: 1200,
    priceUnit: "AED",
    features: [
      "Packing materials",
      "Truck for moving",
      "Movers command",
      "Trolley for moving",
    ],
    isPopular: true,
  },
  {
    id: "premium",
    title: "Premium",
    subtitle: "Full-service move",
    priceFrom: 1600,
    priceUnit: "AED",
    features: [
      "Packing materials",
      "Truck for moving",
      "Movers command",
      "Fragile item protection",
    ],
  },
  {
    id: "vip",
    title: "VIP",
    subtitle: "White-glove service",
    priceFrom: 2000,
    priceUnit: "AED",
    features: [
      "Priority scheduling",
      "Dedicated team lead",
      "Premium packing",
      "All-inclusive service",
    ],
  },
];

// Pricing disclaimer
export const pricingNote = "Final cost depends on volume, distance, and services required. Contact us for a personalized quote.";
