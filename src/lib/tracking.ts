// Analytics tracking utilities for Expert Mover
// These functions can be connected to Google Analytics, Meta Pixel, etc.

type EventCategory = "conversion" | "engagement" | "navigation";

interface TrackingEvent {
  category: EventCategory;
  action: string;
  label?: string;
  value?: number;
}

// Generic tracking function - can be connected to analytics provider
const track = (event: TrackingEvent): void => {
  // Log to console in development
  if (process.env.NODE_ENV === "development") {
    console.log("[Analytics]", event);
  }
  
  // Google Analytics 4 (if available)
  if (typeof window !== "undefined" && "gtag" in window) {
    (window as Window & { gtag: (...args: unknown[]) => void }).gtag("event", event.action, {
      event_category: event.category,
      event_label: event.label,
      value: event.value,
    });
  }
};

// Conversion Events
export const trackQuoteClick = (source: string, location: string): void => {
  track({
    category: "conversion",
    action: "quote_cta_click",
    label: `${source}_${location}`,
  });
};

export const trackWhatsAppClick = (source: string, location: string): void => {
  track({
    category: "conversion",
    action: "whatsapp_cta_click",
    label: `${source}_${location}`,
  });
};

export const trackPhoneClick = (source: string): void => {
  track({
    category: "conversion",
    action: "call_click",
    label: source,
  });
};

export const trackFormSubmission = (formType: string, moveType?: string): void => {
  track({
    category: "conversion",
    action: "form_submission",
    label: `${formType}_${moveType || "general"}`,
  });
};

// Engagement Events
export const trackServiceClick = (serviceId: string, source: string): void => {
  track({
    category: "engagement",
    action: "service_category_click",
    label: `${serviceId}_${source}`,
  });
};

export const trackTestimonialView = (testimonialId: string): void => {
  track({
    category: "engagement",
    action: "testimonial_view",
    label: testimonialId,
  });
};

export const trackPricingView = (tierId: string): void => {
  track({
    category: "engagement",
    action: "pricing_view",
    label: tierId,
  });
};

// Navigation Events
export const trackPageView = (pageName: string): void => {
  track({
    category: "navigation",
    action: "page_view",
    label: pageName,
  });
};

export const trackScrollDepth = (depth: number): void => {
  track({
    category: "engagement",
    action: "scroll_depth",
    value: depth,
  });
};
