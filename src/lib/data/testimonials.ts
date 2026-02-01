// Testimonials data for Expert Mover

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  moveType: "Home" | "Office" | "Villa" | "International" | "Storage";
  rating: number;
  text: string;
  date: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Ahmed Al Maktoum",
    location: "Dubai Marina",
    moveType: "Villa",
    rating: 5,
    text: "Exceptional service from start to finish. The team arrived on time, handled all our furniture with care, and completed the move faster than expected. Highly recommend Expert Mover for any relocation needs.",
    date: "2024-12",
  },
  {
    id: "2",
    name: "Sarah Mitchell",
    location: "Business Bay",
    moveType: "Office",
    rating: 5,
    text: "We relocated our entire office with zero downtime. The coordination was flawless, and our IT equipment was handled professionally. Best moving experience we've had in Dubai.",
    date: "2024-11",
  },
  {
    id: "3",
    name: "Mohammed Rashid",
    location: "JBR",
    moveType: "Home",
    rating: 5,
    text: "From the initial quote to the final delivery, everything was transparent and professional. No hidden charges, careful handling, and friendly staff. Will definitely use again.",
    date: "2024-11",
  },
  {
    id: "4",
    name: "Priya Sharma",
    location: "Silicon Oasis",
    moveType: "Home",
    rating: 5,
    text: "Moved from a 2BHK apartment smoothly. The packing team was meticulous, and nothing was damaged. Very impressed with the level of care they showed for my belongings.",
    date: "2024-10",
  },
  {
    id: "5",
    name: "James Wilson",
    location: "DIFC",
    moveType: "International",
    rating: 5,
    text: "Relocated from Dubai to London. Expert Mover handled everything - packing, customs, shipping. Items arrived in perfect condition. Outstanding international moving service.",
    date: "2024-10",
  },
  {
    id: "6",
    name: "Fatima Hassan",
    location: "Al Barsha",
    moveType: "Villa",
    rating: 5,
    text: "Moving a 5-bedroom villa seemed daunting, but Expert Mover made it effortless. They disassembled and reassembled all furniture perfectly. Professional team all around.",
    date: "2024-09",
  },
  {
    id: "7",
    name: "David Chen",
    location: "Downtown Dubai",
    moveType: "Storage",
    rating: 5,
    text: "Needed storage for 6 months during renovation. The facility was clean, secure, and climate-controlled. My items were in perfect condition when retrieved. Great service!",
    date: "2024-09",
  },
  {
    id: "8",
    name: "Layla Ibrahim",
    location: "Palm Jumeirah",
    moveType: "Villa",
    rating: 5,
    text: "Third time using Expert Mover and they never disappoint. Consistent quality, reasonable pricing, and always on schedule. The best movers in Dubai, hands down.",
    date: "2024-08",
  },
];

// Aggregate statistics from testimonials
export const testimonialStats = {
  averageRating: 5.0,
  totalReviews: 850,
  satisfactionRate: 99,
};
