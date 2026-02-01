"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FaWhatsapp, FaStar, FaShieldAlt, FaHeadset, FaClock, FaPhone } from "react-icons/fa";
import { contactInfo, trustIndicators, trustStats, getSimpleWhatsAppLink } from "@/lib/data/contact";
import { trackWhatsAppClick, trackQuoteClick, trackPhoneClick } from "@/lib/tracking";

interface HeroProps {
  onOpenQuoteModal?: () => void;
}

export default function Hero({ onOpenQuoteModal }: HeroProps) {
  const shouldReduceMotion = useReducedMotion();
  const handleWhatsAppClick = () => {
    trackWhatsAppClick("home", "hero");
  };

  const handleQuoteClick = () => {
    trackQuoteClick("home", "hero");
    onOpenQuoteModal?.();
  };

  const handlePhoneClick = () => {
    trackPhoneClick("hero");
  };

  // Trust bar icons mapping
  const trustIcons: Record<string, typeof FaStar> = {
    customers: FaStar,
    insured: FaShieldAlt,
    support: FaHeadset,
    sameday: FaClock,
  };

  return (
    <section id="top" className="relative min-h-[85vh] flex items-center overflow-hidden bg-[var(--color-navy)]">
      {/* Background - Clean and elegant */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[var(--color-navy)]" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[var(--color-orange)]/10 to-transparent" />
      </div>

      {/* Content */}
      <div className="container relative z-10 py-20 md:py-28">
        <div className="max-w-3xl">
          {/* Experience Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 text-white/60 text-sm mb-6"
          >
            <span>{trustStats.yearsExperience} years experience</span>
            <span className="w-1 h-1 bg-white/30 rounded-full" />
            <span>{trustStats.customersServed} moves completed</span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-6 leading-[1.1] tracking-tight"
            style={{ fontSize: 'clamp(2.25rem, 5vw, 4rem)' }}
          >
            <span className="text-white">Professional Movers</span>
            <br />
            <span className="text-[var(--color-orange)]">Across the UAE</span>
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/80 text-lg md:text-xl mb-10 max-w-xl leading-relaxed"
          >
            From packing to delivery — we handle your move with care. Transparent pricing, zero stress.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-start gap-4"
          >
            <button
              onClick={handleQuoteClick}
              className="btn btn-primary w-full sm:w-auto"
            >
              Get Free Quote
            </button>
            <a
              href={getSimpleWhatsAppLink()}
              onClick={handleWhatsAppClick}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-light w-full sm:w-auto"
            >
              <FaWhatsapp className="text-lg" />
              WhatsApp Us
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[var(--color-background)] to-transparent z-10 pointer-events-none" />
    </section>
  );
}
