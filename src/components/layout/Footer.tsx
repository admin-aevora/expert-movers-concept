"use client";

import Link from "next/link";
import { FaWhatsapp, FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { contactInfo, getSimpleWhatsAppLink, operatingHours } from "@/lib/data/contact";
import { services } from "@/lib/data/services";
import { trackWhatsAppClick, trackPhoneClick } from "@/lib/tracking";

// Use a constant year to avoid hydration mismatch
const CURRENT_YEAR = 2026;

export default function Footer() {
  const handleWhatsAppClick = () => {
    trackWhatsAppClick("footer", "contact");
  };

  const handlePhoneClick = () => {
    trackPhoneClick("footer");
  };

  return (
    <footer className="section-navy">
      <div className="container">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          {/* Company Info */}
          <div>
            <Link href="/" className="inline-block mb-6">
              <span className="text-xl font-bold tracking-tight uppercase text-white">
                Expert<span className="text-[var(--color-orange)]">Mover</span>
              </span>
            </Link>
            <p className="text-[var(--color-gray-light)] text-sm mb-6 leading-relaxed">
              Professional movers & packers in Dubai since 2009. Trusted by 10,000+ customers for reliable, stress-free relocations.
            </p>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-[var(--color-orange)] font-semibold">{operatingHours.weekdays.hours}</span>
              <span className="text-[var(--color-gray-light)]">|</span>
              <span className="text-[var(--color-gray-light)]">{operatingHours.note}</span>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-6">
              Services
            </h4>
            <ul className="space-y-3">
              {services.filter((service) => service.category === "core").slice(0, 6).map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-[var(--color-gray-light)] text-sm hover:text-white transition-colors"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-[var(--color-gray-light)] text-sm hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-[var(--color-gray-light)] text-sm hover:text-white transition-colors">
                  All Services
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-[var(--color-gray-light)] text-sm hover:text-white transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-[var(--color-gray-light)] text-sm hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[var(--color-gray-light)] text-sm hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-6">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href={contactInfo.phone.link}
                  onClick={handlePhoneClick}
                  className="flex items-start gap-3 text-[var(--color-gray-light)] hover:text-white transition-colors group"
                >
                  <FaPhone className="text-[var(--color-orange)] mt-1 flex-shrink-0" />
                  <span className="text-sm">{contactInfo.phone.display}</span>
                </a>
              </li>
              <li>
                <a
                  href={getSimpleWhatsAppLink()}
                  onClick={handleWhatsAppClick}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-[var(--color-gray-light)] hover:text-white transition-colors group"
                >
                  <FaWhatsapp className="text-[var(--color-whatsapp)] mt-1 flex-shrink-0" />
                  <span className="text-sm">WhatsApp Us</span>
                </a>
              </li>
              <li>
                <a
                  href={contactInfo.email.link}
                  className="flex items-start gap-3 text-[var(--color-gray-light)] hover:text-white transition-colors group"
                >
                  <FaEnvelope className="text-[var(--color-orange)] mt-1 flex-shrink-0" />
                  <span className="text-sm">{contactInfo.email.address}</span>
                </a>
              </li>
              <li>
                <a
                  href={contactInfo.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-[var(--color-gray-light)] hover:text-white transition-colors group"
                >
                  <FaMapMarkerAlt className="text-[var(--color-orange)] mt-1 flex-shrink-0" />
                  <span className="text-sm leading-relaxed">{contactInfo.address.full}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[var(--color-gray)] text-sm">
            &copy; {CURRENT_YEAR} {contactInfo.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="text-[var(--color-gray)] text-sm hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-[var(--color-gray)] text-sm hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
