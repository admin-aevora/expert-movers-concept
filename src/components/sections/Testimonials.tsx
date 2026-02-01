"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaStar, FaChevronLeft, FaChevronRight, FaQuoteLeft } from "react-icons/fa";
import { testimonials, testimonialStats } from "@/lib/data/testimonials";
import { trackTestimonialView } from "@/lib/tracking";

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerPage = 3;
  const totalPages = Math.ceil(testimonials.length / itemsPerPage);

  const goToNext = () => {
    const nextIndex = (currentIndex + 1) % totalPages;
    setCurrentIndex(nextIndex);
    trackTestimonialView(`page_${nextIndex}`);
  };

  const goToPrev = () => {
    const prevIndex = currentIndex === 0 ? totalPages - 1 : currentIndex - 1;
    setCurrentIndex(prevIndex);
    trackTestimonialView(`page_${prevIndex}`);
  };

  const currentTestimonials = testimonials.slice(
    currentIndex * itemsPerPage,
    (currentIndex + 1) * itemsPerPage
  );

  return (
    <section className="section section-white">
      <div className="container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="mb-4 text-[var(--color-navy)]">
            What Our Clients Say
          </h2>
          <div className="flex items-center justify-center gap-2">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} className="text-[var(--color-orange)] text-sm" />
              ))}
            </div>
            <span className="text-[var(--color-gray)] text-sm">
              {testimonialStats.averageRating} from {testimonialStats.totalReviews}+ reviews
            </span>
          </div>
        </motion.div>

        {/* Testimonials Carousel */}
        <div className="relative px-8 lg:px-16">
          {/* Navigation Buttons */}
          <button
            onClick={goToPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 flex items-center justify-center text-[var(--color-gray)] hover:text-[var(--color-orange)] transition-colors"
            aria-label="Previous testimonials"
          >
            <FaChevronLeft className="text-lg" />
          </button>
          <button
            onClick={goToNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 flex items-center justify-center text-[var(--color-gray)] hover:text-[var(--color-orange)] transition-colors"
            aria-label="Next testimonials"
          >
            <FaChevronRight className="text-lg" />
          </button>

          {/* Testimonials Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {currentTestimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="testimonial-card"
                >
                  {/* Rating */}
                  <div className="flex items-center gap-0.5 mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <FaStar key={i} className="text-[var(--color-orange)] text-xs" />
                    ))}
                  </div>
                  
                  {/* Quote */}
                  <p className="text-[var(--color-gray)] text-sm leading-relaxed mb-4 line-clamp-4">
                    &ldquo;{testimonial.text}&rdquo;
                  </p>
                  
                  {/* Author */}
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-[var(--color-navy)] text-sm">
                        {testimonial.name}
                      </p>
                      <p className="text-[var(--color-gray-light)] text-xs">
                        {testimonial.location}
                      </p>
                    </div>
                    <span className="testimonial-badge">
                      {testimonial.moveType}
                    </span>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Pagination Dots */}
        <div className="flex items-center justify-center gap-1.5 mt-8">
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setCurrentIndex(i);
                trackTestimonialView(`page_${i}`);
              }}
              className={`h-1.5 rounded-full transition-all ${
                i === currentIndex
                  ? "w-6 bg-[var(--color-orange)]"
                  : "w-1.5 bg-[var(--color-gray-muted)] hover:bg-[var(--color-gray)]"
              }`}
              aria-label={`Go to page ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
