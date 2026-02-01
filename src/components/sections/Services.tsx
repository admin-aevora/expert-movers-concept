"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FaArrowRight, FaHome, FaBuilding, FaBox, FaWarehouse, FaGlobe, FaTools, FaTruck, FaWrench, FaPaintRoller, FaBroom, FaIndustry, FaKeyboard } from "react-icons/fa";
import { services } from "@/lib/data/services";
import { trackServiceClick, trackQuoteClick } from "@/lib/tracking";

interface ServicesProps {
  onOpenQuoteModal?: () => void;
}

// Icon mapping for each service
const iconMap: Record<string, typeof FaHome> = {
  residential: FaHome,
  office: FaBuilding,
  packing: FaBox,
  storage: FaWarehouse,
  international: FaGlobe,
  furniture: FaTools,
  villa: FaHome,
  equipment: FaIndustry,
  piano: FaKeyboard,
  warehouse: FaWarehouse,
  transport: FaTruck,
  handyman: FaWrench,
  painting: FaPaintRoller,
  cleaning: FaBroom,
};

export default function Services({ onOpenQuoteModal }: ServicesProps) {
  const handleServiceClick = (serviceId: string) => {
    trackServiceClick(serviceId, "home_services");
  };

  const handleQuoteClick = () => {
    trackQuoteClick("home", "services");
    onOpenQuoteModal?.();
  };

  return (
    <section id="services" className="section section-white">
      <div className="container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="mb-4 text-[var(--color-navy)]">
            Our Services
          </h2>
          <p className="text-[var(--color-gray)] text-base max-w-xl mx-auto">
            Professional moving solutions tailored to your needs.
          </p>
        </motion.div>

        {/* Core Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.filter((service) => service.category === "core").map((service, index) => {
            const Icon = iconMap[service.id] || FaBox;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <Link
                  href={`/services/${service.slug}`}
                  onClick={() => handleServiceClick(service.id)}
                  className="group block h-full"
                >
                  <div className="light-card h-full p-6">
                    {/* Icon */}
                    <div className="w-10 h-10 flex items-center justify-center bg-[var(--color-orange)]/10 text-[var(--color-orange)] rounded-lg mb-4 group-hover:bg-[var(--color-orange)] group-hover:text-white transition-colors">
                      <Icon className="text-lg" />
                    </div>
                    
                    {/* Content */}
                    <h3 className="text-lg font-semibold text-[var(--color-navy)] mb-2">
                      {service.title}
                    </h3>
                    <p className="text-[var(--color-gray)] text-sm mb-4 leading-relaxed">
                      {service.benefit}
                    </p>
                    
                    {/* Learn More */}
                    <div className="flex items-center gap-2 text-[var(--color-orange)] text-sm font-medium group-hover:gap-3 transition-all">
                      <span>Learn more</span>
                      <FaArrowRight className="text-xs" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-14"
        >
          <button onClick={handleQuoteClick} className="btn btn-primary">
            Get a Quote
          </button>
        </motion.div>
      </div>
    </section>
  );
}
