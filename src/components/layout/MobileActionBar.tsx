"use client";

import { FaWhatsapp } from "react-icons/fa";
import { getSimpleWhatsAppLink } from "@/lib/data/contact";
import { trackWhatsAppClick, trackQuoteClick } from "@/lib/tracking";

interface MobileActionBarProps {
  onOpenQuoteModal?: () => void;
}

export default function MobileActionBar({ onOpenQuoteModal }: MobileActionBarProps) {
  const handleWhatsAppClick = () => {
    trackWhatsAppClick("mobile_bar", "sticky");
  };

  const handleQuoteClick = () => {
    trackQuoteClick("mobile_bar", "sticky");
    onOpenQuoteModal?.();
  };

  return (
    <div className="mobile-action-bar">
      <a
        href={getSimpleWhatsAppLink()}
        onClick={handleWhatsAppClick}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-whatsapp flex-1 justify-center"
      >
        <FaWhatsapp className="text-lg" />
        <span>WhatsApp</span>
      </a>
      <button
        onClick={handleQuoteClick}
        className="btn btn-primary flex-1 justify-center"
      >
        Get Quote
      </button>
    </div>
  );
}
