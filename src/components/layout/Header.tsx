"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenu, HiX } from "react-icons/hi";
import { FaWhatsapp, FaPhone } from "react-icons/fa";
import { contactInfo, getSimpleWhatsAppLink } from "@/lib/data/contact";
import { trackWhatsAppClick, trackPhoneClick, trackQuoteClick } from "@/lib/tracking";

const navLinks = [
  { href: "#top", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#coverage", label: "Coverage" },
  { href: "#pricing", label: "Pricing" },
  { href: "#contact", label: "Contact" },
];

interface HeaderProps {
  onOpenQuoteModal?: () => void;
}

export default function Header({ onOpenQuoteModal }: HeaderProps) {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Allow transparent header on homepage
  const isHomePage = pathname === "/";
  const shouldBeTransparent = isHomePage && !isScrolled;

  const isActive = (href: string) => {
    if (href.startsWith("#")) return false;
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const handleWhatsAppClick = () => {
    trackWhatsAppClick("header", "nav");
  };

  const handlePhoneClick = () => {
    trackPhoneClick("header");
  };

  const handleQuoteClick = () => {
    trackQuoteClick("header", "nav");
    onOpenQuoteModal?.();
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          shouldBeTransparent
            ? "bg-transparent py-5"
            : "bg-white/95 backdrop-blur-md border-b border-[var(--color-gray-muted)] py-3 shadow-sm"
        }`}
      >
        <div className="container flex items-center justify-between">
          {/* Logo - Enhanced */}
          <Link href="/" className="relative z-50">
            <span
              className={`text-xl md:text-2xl font-extrabold tracking-tighter transition-all uppercase ${
                shouldBeTransparent && !isMobileMenuOpen
                  ? "text-white drop-shadow-lg"
                  : "text-[var(--color-navy)]"
              }`}
            >
              EXPERT<span className="text-[var(--color-orange)]">MOVER</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-semibold tracking-wide uppercase transition-colors hover:text-[var(--color-orange)] ${
                  isActive(link.href)
                    ? "text-[var(--color-orange)]"
                    : shouldBeTransparent
                    ? "text-white"
                    : "text-[var(--color-gray)]"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={contactInfo.phone.link}
              onClick={handlePhoneClick}
              className={`flex items-center gap-2 text-sm font-semibold transition-colors ${
                shouldBeTransparent
                  ? "text-white hover:text-[var(--color-orange)]"
                  : "text-[var(--color-gray)] hover:text-[var(--color-orange)]"
              }`}
            >
              <FaPhone className="text-xs" />
              <span className="hidden xl:inline">{contactInfo.phone.display}</span>
            </a>
            <a
              href={getSimpleWhatsAppLink()}
              onClick={handleWhatsAppClick}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-sm"
            >
              <FaWhatsapp className="text-lg" />
              <span>WhatsApp</span>
            </a>
            <button onClick={handleQuoteClick} className="btn btn-primary btn-sm">
              Get Quote
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`lg:hidden relative z-50 p-2 transition-all ${
              isMobileMenuOpen
                ? "text-white"
                : shouldBeTransparent
                ? "text-white"
                : "text-[var(--color-navy)]"
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMobileMenuOpen ? (
              <HiX className="w-6 h-6" />
            ) : (
              <HiMenu className="w-6 h-6" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-[var(--color-ink)] z-40 lg:hidden"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="flex flex-col items-center justify-center h-full gap-6 px-6"
            >
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 + index * 0.05 }}
                >
                  <a
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`text-2xl font-bold uppercase tracking-wide transition-colors ${
                      isActive(link.href)
                        ? "text-[var(--color-orange)]"
                        : "text-white hover:text-[var(--color-orange)]"
                    }`}
                  >
                    {link.label}
                  </a>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.4 }}
                className="flex flex-col gap-4 mt-8 w-full max-w-xs"
              >
                <button
                  onClick={() => {
                    handleQuoteClick();
                    setIsMobileMenuOpen(false);
                  }}
                  className="btn btn-primary w-full justify-center"
                >
                  Get Free Quote
                </button>
                <a
                  href={getSimpleWhatsAppLink()}
                  onClick={() => {
                    handleWhatsAppClick();
                    setIsMobileMenuOpen(false);
                  }}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp w-full justify-center"
                >
                  <FaWhatsapp className="text-lg" />
                  WhatsApp Us
                </a>
                <a
                  href={contactInfo.phone.link}
                  onClick={handlePhoneClick}
                  className="btn btn-outline w-full justify-center"
                >
                  <FaPhone />
                  Call {contactInfo.phone.display}
                </a>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
