// Contact information and business details for Expert Mover

export const contactInfo = {
  // Business name
  name: "Expert Mover",
  shortName: "Expert Mover",
  tagline: "Professional Movers & Packers in Dubai",
  
  // Years in business
  experience: "14+",
  foundedYear: 2009,
  
  // Location - Dubai (Business Bay)
  address: {
    street: "The Executive Tower",
    area: "Near Business Bay Metro Station",
    city: "Dubai",
    country: "UAE",
    poBox: "P.O. Box: 23100",
    full: "The Executive Tower, Near Business Bay Metro Station, Dubai, UAE",
  },
  
  // Phone
  phone: {
    display: "+971 55 889 6400",
    link: "tel:+971558896400",
    raw: "+971558896400",
  },
  
  // WhatsApp - Primary booking channel
  whatsapp: {
    number: "+971558896400",
    display: "+971 55 889 6400",
    link: "https://wa.me/971558896400",
    // Pre-formatted message for general inquiries
    messageTemplate: "Hi Expert Mover,\nI'd like to get a quote for my move.\n\nMove type: \nPickup location: \nDestination: \nPreferred date: \nMy name: ",
  },
  
  // Email
  email: {
    address: "info@expertmover.ae",
    link: "mailto:info@expertmover.ae",
  },
  
  // Website
  website: {
    url: "https://expertmover.ae",
    display: "expertmover.ae",
  },
  
  // Google Maps - Dubai location
  maps: {
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.178509393029!2d55.26127031544395!3d25.18414898389897!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f682829c85c07%3A0x4f7ac0e89f79e6a5!2sBusiness%20Bay%2C%20Dubai!5e0!3m2!1sen!2sae!4v1",
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=Expert+Mover+Dubai+Business+Bay",
  },
};

// Operating hours
export const operatingHours = {
  weekdays: {
    days: "Sunday - Saturday",
    hours: "24/7 Available",
  },
  note: "Same-day moves available",
};

// Trust statistics for hero and trust sections
export const trustStats = {
  customersServed: "10,000+",
  yearsExperience: "14+",
  movesCompleted: "25,000+",
  rating: "4.8",
  reviewCount: 850,
};

// Trust indicators for hero section
export const trustIndicators = [
  {
    id: "customers",
    text: "10,000+ happy customers",
  },
  {
    id: "insured",
    text: "Fully insured moves",
  },
  {
    id: "support",
    text: "24/7 support",
  },
  {
    id: "sameday",
    text: "Same-day available",
  },
];

// Generate WhatsApp link with custom message for specific service
export const getWhatsAppLink = (
  moveType?: string,
  pickup?: string,
  destination?: string,
  date?: string,
  name?: string
): string => {
  const baseUrl = contactInfo.whatsapp.link;
  
  let message = "Hi Expert Mover,\n";
  message += "I'd like to get a quote for my move.\n\n";
  message += `Move type: ${moveType || ""}\n`;
  message += `Pickup location: ${pickup || ""}\n`;
  message += `Destination: ${destination || ""}\n`;
  message += `Preferred date: ${date || ""}\n`;
  message += `My name: ${name || ""}`;
  
  return `${baseUrl}?text=${encodeURIComponent(message)}`;
};

// Generate simple WhatsApp link for general inquiries
export const getSimpleWhatsAppLink = (): string => {
  return `${contactInfo.whatsapp.link}?text=${encodeURIComponent(contactInfo.whatsapp.messageTemplate)}`;
};
