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
    <section id="contact" className="section-navy py-16 md:py-20">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-white text-2xl md:text-3xl font-semibold mb-4">
              Ready to Move?
            </h2>
            <p className="text-white/70 text-base mb-8">
              Get a free quote today. We&apos;re here to help 24/7.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row justify-center gap-4 mb-10">
              <button
                onClick={handleQuoteClick}
                className="btn btn-primary"
              >
                Get Free Quote
              </button>
              <a
                href={getSimpleWhatsAppLink()}
                onClick={handleWhatsAppClick}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light"
              >
                <FaWhatsapp className="text-lg" />
                WhatsApp Us
              </a>
            </div>

            {/* Contact Info */}
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <a
                href={contactInfo.phone.link}
                onClick={handlePhoneClick}
                className="flex items-center gap-2 text-white/70 hover:text-white transition-colors"
              >
                <FaPhone className="text-xs" />
                <span>{contactInfo.phone.display}</span>
              </a>
              <a
                href={contactInfo.email.link}
                className="flex items-center gap-2 text-white/70 hover:text-white transition-colors"
              >
                <FaEnvelope className="text-xs" />
                <span>{contactInfo.email.address}</span>
              </a>
              <a
                href={contactInfo.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/70 hover:text-white transition-colors"
              >
                <FaMapMarkerAlt className="text-xs" />
                <span>{contactInfo.address.area}, {contactInfo.address.city}</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
