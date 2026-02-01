// Services data for Expert Mover

export interface Service {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  benefit: string;
  features: string[];
  slug: string;
  category: "core" | "specialty" | "support";
}

export const services: Service[] = [
  {
    id: "residential",
    title: "Residential Moving",
    shortTitle: "Home Moving",
    description: "Complete home relocation across the UAE. From studios to villas, every move is handled with care and precision.",
    benefit: "Apartment, villa & townhouse moves",
    features: [
      "Studio, 1-3 BHK, and villa relocations",
      "Furniture disassembly & reassembly",
      "Protected packing for fragile items",
      "Same-day and scheduled moves",
    ],
    slug: "residential-moving",
    category: "core",
  },
  {
    id: "villa",
    title: "Villa Moving",
    shortTitle: "Villa Moving",
    description: "Specialized villa moving with large-item handling, careful packing, and full setup at destination.",
    benefit: "Large home relocation specialists",
    features: [
      "Heavy furniture handling",
      "Custom crating and padding",
      "Multi-truck coordination",
      "On-site move supervisor",
    ],
    slug: "villa-moving",
    category: "core",
  },
  {
    id: "office",
    title: "Office & Corporate Moving",
    shortTitle: "Office Moving",
    description: "Business relocations with minimal downtime. We move IT equipment, workstations, and inventory safely.",
    benefit: "IT & workstation relocation",
    features: [
      "After-hours moves available",
      "Secure handling of equipment",
      "Labeling & inventory systems",
      "Fast setup at new location",
    ],
    slug: "office-moving",
    category: "core",
  },
  {
    id: "international",
    title: "International Moving",
    shortTitle: "International",
    description: "Sea and air freight relocation with customs support and door-to-door delivery.",
    benefit: "Sea & air freight worldwide",
    features: [
      "Documentation & customs clearance",
      "Door-to-door delivery",
      "Secure packing for long haul",
      "Transit tracking updates",
    ],
    slug: "international-moving",
    category: "core",
  },
  {
    id: "packing",
    title: "Packing & Unpacking",
    shortTitle: "Packing",
    description: "Professional packing using premium materials and systematic labeling to prevent damage.",
    benefit: "Fragile item protection",
    features: [
      "Premium packing materials",
      "Fragile items protected",
      "Labeling & inventory",
      "Unpacking & setup",
    ],
    slug: "packing-services",
    category: "core",
  },
  {
    id: "storage",
    title: "Storage Solutions",
    shortTitle: "Storage",
    description: "Short and long-term secure storage for furniture, documents, and equipment.",
    benefit: "Short & long-term storage",
    features: [
      "Climate-controlled options",
      "24/7 security monitoring",
      "Flexible storage terms",
      "Easy access scheduling",
    ],
    slug: "storage-solutions",
    category: "core",
  },
  {
    id: "equipment",
    title: "Equipment Movers",
    shortTitle: "Equipment",
    description: "Specialized moving for hospital, restaurant, and industrial equipment.",
    benefit: "Heavy equipment handling",
    features: [
      "Hospital & restaurant equipment",
      "Industrial machinery moves",
      "Special lifting gear",
      "Risk-managed transport",
    ],
    slug: "equipment-movers",
    category: "specialty",
  },
  {
    id: "piano",
    title: "Piano Movers",
    shortTitle: "Piano Moving",
    description: "Safe piano moving with protective padding and careful load management.",
    benefit: "Delicate instrument transport",
    features: [
      "Custom padding & strapping",
      "Staircase handling",
      "Skilled lifting crew",
      "Damage protection",
    ],
    slug: "piano-movers",
    category: "specialty",
  },
  {
    id: "warehouse",
    title: "Warehouse Moving",
    shortTitle: "Warehouse",
    description: "End-to-end warehouse relocation with inventory tracking and logistics planning.",
    benefit: "Full warehouse relocation",
    features: [
      "Inventory management",
      "Racking dismantle & setup",
      "Minimal downtime",
      "Dedicated project lead",
    ],
    slug: "warehouse-moving",
    category: "specialty",
  },
  {
    id: "transport",
    title: "Transportation",
    shortTitle: "Transportation",
    description: "Pickup trucks and transport services for partial moves and cargo.",
    benefit: "Pickup truck & cargo transport",
    features: [
      "Pickup truck rentals",
      "Local cargo transport",
      "Flexible scheduling",
      "Fast turnaround",
    ],
    slug: "transportation",
    category: "specialty",
  },
  {
    id: "handyman",
    title: "Installation & Handyman",
    shortTitle: "Handyman",
    description: "Door, glass, and partition installation handled by certified technicians.",
    benefit: "Installation & repair services",
    features: [
      "Door & stair installation",
      "Glass partitions & shower glass",
      "Aluminum & glass works",
      "Professional finishing",
    ],
    slug: "handyman-services",
    category: "support",
  },
  {
    id: "painting",
    title: "Painting Services",
    shortTitle: "Painting",
    description: "Professional painting services for homes and offices before or after move-in.",
    benefit: "Interior & exterior painting",
    features: [
      "Surface preparation",
      "Fast dry options",
      "Clean finish",
      "Move-in ready service",
    ],
    slug: "painting-services",
    category: "support",
  },
  {
    id: "cleaning",
    title: "Cleaning Services",
    shortTitle: "Cleaning",
    description: "Move-in and move-out cleaning with trained staff and quality control.",
    benefit: "Move-in ready cleaning",
    features: [
      "Deep cleaning options",
      "Post-move cleanup",
      "Flexible booking",
      "Quality assurance",
    ],
    slug: "cleaning-services",
    category: "support",
  },
];

// Why Choose Us reasons
export interface WhyUsItem {
  id: string;
  title: string;
  description: string;
}

export const whyChooseUs: WhyUsItem[] = [
  {
    id: "licensed",
    title: "Fully Licensed & Insured",
    description: "Complete coverage for your peace of mind. All moves are fully insured against any damage.",
  },
  {
    id: "trained",
    title: "Professional Trained Movers",
    description: "Our team undergoes rigorous training to handle your belongings with expert care.",
  },
  {
    id: "pricing",
    title: "Transparent Pricing",
    description: "No hidden fees, no surprises. Get a clear quote upfront with itemized costs.",
  },
  {
    id: "valuables",
    title: "Safe Handling of Valuables",
    description: "Special care for fragile items, antiques, and valuable possessions.",
  },
  {
    id: "ontime",
    title: "On-Time Delivery Guarantee",
    description: "We respect your schedule. Timely pickup and delivery, every time.",
  },
  {
    id: "support",
    title: "24/7 Customer Support",
    description: "Round-the-clock assistance. We're here whenever you need us.",
  },
];

// How It Works steps
export interface ProcessStep {
  id: string;
  step: number;
  title: string;
  description: string;
}

export const howItWorks: ProcessStep[] = [
  {
    id: "details",
    step: 1,
    title: "Tell Us Your Details",
    description: "Share your move type, date & locations via our quick form or WhatsApp.",
  },
  {
    id: "estimate",
    step: 2,
    title: "Get a Free Estimate",
    description: "We respond with a transparent, personalized quote tailored to your needs.",
  },
  {
    id: "move",
    step: 3,
    title: "We Handle the Move",
    description: "Our professional team takes care of packing, loading & transport.",
  },
  {
    id: "delivery",
    step: 4,
    title: "Delivery & Setup",
    description: "We deliver and place items exactly where you want them.",
  },
];

// Move types for forms
export const moveTypes = [
  { value: "home", label: "Home / Apartment Move" },
  { value: "villa", label: "Villa Move" },
  { value: "office", label: "Office / Corporate Move" },
  { value: "storage", label: "Storage Services" },
  { value: "international", label: "International Move" },
  { value: "packing", label: "Packing Only" },
  { value: "equipment", label: "Equipment Moving" },
  { value: "piano", label: "Piano Moving" },
  { value: "handyman", label: "Handyman / Installation" },
];
