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
            Trusted by <span className="text-[var(--color-orange)]">Thousands</span>
          </h2>
          <p className="text-[var(--color-gray)] text-lg max-w-2xl mx-auto mb-6">
            Don&apos;t just take our word for it. Here&apos;s what our customers say about their experience.
          </p>
          
          {/* Stats */}
          <div className="inline-flex items-center gap-4 bg-[var(--color-background-alt)] border border-[var(--color-gray-muted)] px-6 py-3">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} className="text-[var(--color-orange)] text-sm" />
              ))}
            </div>
            <span className="font-bold text-[var(--color-navy)]">
              {testimonialStats.averageRating}
            </span>
            <span className="text-[var(--color-gray)] text-sm">
              ({testimonialStats.totalReviews}+ reviews)
            </span>
          </div>
        </motion.div>

        {/* Testimonials Carousel */}
        <div className="relative">
          {/* Navigation Buttons */}
          <button
            onClick={goToPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-12 z-10 w-10 h-10 flex items-center justify-center bg-[var(--color-background-alt)] text-[var(--color-navy)] hover:bg-[var(--color-orange)] hover:text-white transition-colors border border-[var(--color-gray-muted)]"
            aria-label="Previous testimonials"
          >
            <FaChevronLeft className="text-sm" />
          </button>
          <button
            onClick={goToNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-12 z-10 w-10 h-10 flex items-center justify-center bg-[var(--color-background-alt)] text-[var(--color-navy)] hover:bg-[var(--color-orange)] hover:text-white transition-colors border border-[var(--color-gray-muted)]"
            aria-label="Next testimonials"
          >
            <FaChevronRight className="text-sm" />
          </button>

          {/* Testimonials Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {currentTestimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="testimonial-card relative"
                >
                  {/* Quote icon */}
                  <FaQuoteLeft className="absolute top-4 right-4 text-[var(--color-gray-muted)] text-2xl" />
                  
                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <FaStar key={i} className="text-[var(--color-orange)] text-sm" />
                    ))}
                  </div>
                  
                  {/* Quote */}
                  <p className="text-[var(--color-gray)] text-sm leading-relaxed mb-6 line-clamp-4">
                    &ldquo;{testimonial.text}&rdquo;
                  </p>
                  
                  {/* Author */}
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-bold text-[var(--color-navy)] text-sm">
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
        <div className="flex items-center justify-center gap-2 mt-8">
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setCurrentIndex(i);
                trackTestimonialView(`page_${i}`);
              }}
              className={`w-2 h-2 transition-all ${
                i === currentIndex
                  ? "w-8 bg-[var(--color-orange)]"
                  : "bg-[var(--color-gray-muted)] hover:bg-[var(--color-gray)]"
              }`}
              aria-label={`Go to page ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
