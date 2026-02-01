"use client";

import { motion } from "framer-motion";
import { FaWhatsapp, FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { contactInfo, getSimpleWhatsAppLink } from "@/lib/data/contact";
import { trackWhatsAppClick, trackPhoneClick, trackQuoteClick } from "@/lib/tracking";

interface FinalCTAProps {
  onOpenQuoteModal?: () => void;
}

export default function FinalCTA({ onOpenQuoteModal }: FinalCTAProps) {
  const handleWhatsAppClick = () => {
    trackWhatsAppClick("home", "final_cta");
  };

  const handlePhoneClick = () => {
    trackPhoneClick("final_cta");
  };

  const handleQuoteClick = () => {
    trackQuoteClick("home", "final_cta");
    onOpenQuoteModal?.();
  };

  return (
    <section id="contact" className="section-navy py-20 md:py-28 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[var(--color-orange)]/10 to-transparent" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-gradient-to-tr from-black/20 to-transparent" />
      
      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - CTA Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="tech-line w-24 mb-6" />
            <h2 className="text-white text-3xl md:text-4xl font-bold mb-6">
              Ready to Move<br />
              <span className="text-[var(--color-orange)]">Without Stress?</span>
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-md">
              Get in touch with our team for a free quote or to schedule your move. 
              We&apos;re here to help 24/7.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleQuoteClick}
                className="btn btn-primary btn-lg"
              >
                Start Your Move
              </button>
              <a
                href={getSimpleWhatsAppLink()}
                onClick={handleWhatsAppClick}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light btn-lg"
              >
                <FaWhatsapp className="text-xl" />
                WhatsApp Us
              </a>
            </div>
          </motion.div>

          {/* Right - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {/* Phone */}
            <a
              href={contactInfo.phone.link}
              onClick={handlePhoneClick}
              className="group flex items-start gap-4 p-5 bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
            >
              <div className="w-12 h-12 flex items-center justify-center bg-[var(--color-orange)] text-white flex-shrink-0">
                <FaPhone className="text-lg" />
              </div>
              <div>
                <p className="text-white/60 text-sm mb-1">Call Us</p>
                <p className="text-white font-semibold">
                  {contactInfo.phone.display}
                </p>
              </div>
            </a>

            {/* WhatsApp */}
            <a
              href={getSimpleWhatsAppLink()}
              onClick={handleWhatsAppClick}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-4 p-5 bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
            >
              <div className="w-12 h-12 flex items-center justify-center bg-[var(--color-whatsapp)] text-white flex-shrink-0">
                <FaWhatsapp className="text-lg" />
              </div>
              <div>
                <p className="text-white/60 text-sm mb-1">WhatsApp</p>
                <p className="text-white font-semibold">
                  {contactInfo.whatsapp.display}
                </p>
              </div>
            </a>

            {/* Email */}
            <a
              href={contactInfo.email.link}
              className="group flex items-start gap-4 p-5 bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
            >
              <div className="w-12 h-12 flex items-center justify-center bg-[var(--color-orange)] text-white flex-shrink-0">
                <FaEnvelope className="text-lg" />
              </div>
              <div>
                <p className="text-white/60 text-sm mb-1">Email</p>
                <p className="text-white font-semibold text-sm">
                  {contactInfo.email.address}
                </p>
              </div>
            </a>

            {/* Address */}
            <a
              href={contactInfo.maps.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-4 p-5 bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
            >
              <div className="w-12 h-12 flex items-center justify-center bg-[var(--color-orange)] text-white flex-shrink-0">
                <FaMapMarkerAlt className="text-lg" />
              </div>
              <div>
                <p className="text-white/60 text-sm mb-1">Visit Us</p>
                <p className="text-white font-semibold text-sm">
                  {contactInfo.address.area}, {contactInfo.address.city}
                </p>
              </div>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
