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
    <section id="top" className="relative min-h-[90vh] flex items-center overflow-hidden bg-[var(--color-navy)]">
      {/* Background - Enhanced with better contrast */}
      <div className="absolute inset-0 z-0">
        {/* Base solid navy */}
        <div className="absolute inset-0 bg-[var(--color-navy)]" />
        
        {/* Orange accent gradient - more visible */}
        <div className="absolute top-0 right-0 w-[60%] h-full bg-gradient-to-l from-[var(--color-orange)]/15 via-[var(--color-orange)]/5 to-transparent" />
        
        {/* Bottom dark vignette */}
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/40 to-transparent" />
        
        {/* Subtle grid pattern - less aggressive */}
        <div 
          className="absolute inset-0 opacity-[0.03] grid-animate"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
        
        {/* Diagonal accent line */}
        <div className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-[var(--color-orange)]/40 via-[var(--color-orange)]/20 to-transparent" />

        {/* Scanning line animation */}
        <div className="scan-line" />

        {/* Floating tech glow */}
        <motion.div
          className="absolute -top-24 -right-24 w-72 h-72 bg-[var(--color-neon)]/20 blur-3xl"
          animate={
            shouldReduceMotion
              ? undefined
              : { opacity: [0.3, 0.6, 0.3], scale: [1, 1.15, 1] }
          }
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Content */}
      <div className="container relative z-10 py-24 md:py-32">
        <div className="hero-panel max-w-4xl">
          {/* Experience Badge - Improved visibility */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-3 bg-[var(--color-orange)]/10 backdrop-blur-sm border-2 border-[var(--color-orange)]/30 px-5 py-3 mb-10"
          >
            <span className="text-[var(--color-orange)] font-bold text-base uppercase tracking-widest">
              {trustStats.yearsExperience} Years Experience
            </span>
            <span className="w-1.5 h-1.5 bg-[var(--color-orange)] rounded-full" />
            <span className="text-white font-semibold text-base">
              Trusted by {trustStats.customersServed} Customers
            </span>
          </motion.div>

          {/* Main headline - Better sizing and spacing */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-white mb-8 leading-[1.1] tracking-tight text-shadow-strong"
            style={{ fontSize: 'clamp(2.5rem, 7vw, 5.5rem)' }}
          >
            Fast, Reliable Moves{' '}
            <span className="text-[var(--color-orange)]">Across the UAE</span>
          </motion.h1>

          {/* Sub-headline - Much better contrast */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/90 text-xl md:text-2xl mb-12 max-w-3xl leading-relaxed font-medium text-shadow-strong"
          >
            From packing to delivery — we handle your move with care and precision. 
            Professional movers, transparent pricing, zero stress.
          </motion.p>

          {/* CTA Buttons - More prominent */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-start gap-5 mb-16"
          >
            <button
              onClick={handleQuoteClick}
              className="btn btn-primary px-8 py-4 text-lg font-bold uppercase tracking-wide shadow-xl hover:shadow-2xl transition-all w-full sm:w-auto"
            >
              Get Free Quote
            </button>
            <a
              href={contactInfo.phone.link}
              onClick={handlePhoneClick}
              className="btn btn-outline-light px-8 py-4 text-lg font-bold uppercase tracking-wide shadow-xl hover:shadow-2xl transition-all w-full sm:w-auto"
            >
              <FaPhone className="text-xl" />
              Call Now
            </a>
            <a
              href={getSimpleWhatsAppLink()}
              onClick={handleWhatsAppClick}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp px-8 py-4 text-lg font-bold uppercase tracking-wide shadow-xl hover:shadow-2xl transition-all w-full sm:w-auto"
            >
              <FaWhatsapp className="text-2xl" />
              WhatsApp Us
            </a>
          </motion.div>

          {/* Trust bar - Better visibility */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center gap-6 md:gap-8"
          >
            {trustIndicators.map((item) => {
              const Icon = trustIcons[item.id] || FaStar;
              return (
                <div
                  key={item.id}
                  className="flex items-center gap-3 bg-white/5 backdrop-blur-sm px-4 py-2.5 border border-white/10"
                >
                  <Icon className="text-[var(--color-orange)] text-lg" />
                  <span className="text-white text-sm md:text-base font-semibold whitespace-nowrap">
                    {item.text}
                  </span>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#F1F5F9] to-transparent z-10 pointer-events-none" />
    </section>
  );
}
