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
          className="text-center mb-16"
        >
          <h2 className="mb-4 text-[var(--color-navy)]">
            Our <span className="text-[var(--color-orange)]">Core</span> Services
          </h2>
          <p className="text-[var(--color-gray)] text-lg max-w-2xl mx-auto">
            Complete moving solutions for every need. From apartments to villas, 
            local to international — we&apos;ve got you covered.
          </p>
        </motion.div>

        {/* Core Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.filter((service) => service.category === "core").map((service, index) => {
            const Icon = iconMap[service.id] || FaBox;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link
                  href={`/services/${service.slug}`}
                  onClick={() => handleServiceClick(service.id)}
                  className="group block h-full"
                >
                  <div className="light-card h-full p-6 relative overflow-hidden">
                    {/* Background accent */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-orange)]/5 transform translate-x-16 -translate-y-16 group-hover:translate-x-8 group-hover:-translate-y-8 transition-transform duration-500" />
                    
                    <div className="relative z-10">
                      {/* Icon */}
                      <div className="w-14 h-14 flex items-center justify-center bg-[var(--color-orange)] text-white mb-5">
                        <Icon className="text-2xl" />
                      </div>
                      
                      {/* Content */}
                      <h3 className="text-xl font-bold text-[var(--color-navy)] mb-2">
                        {service.title}
                      </h3>
                      <p className="text-[var(--color-gray)] text-sm mb-4">
                        {service.benefit}
                      </p>
                      
                      {/* Features */}
                      <ul className="space-y-2 mb-6">
                        {service.features.slice(0, 3).map((feature, idx) => (
                          <li key={idx} className="text-[var(--color-gray-light)] text-xs flex items-center gap-2">
                            <span className="w-1 h-1 bg-[var(--color-orange)] flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                      
                      {/* Learn More */}
                      <div className="flex items-center gap-2 text-[var(--color-orange)] text-sm font-semibold uppercase tracking-wide group-hover:gap-3 transition-all">
                        <span>Learn More</span>
                        <FaArrowRight className="text-xs" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Specialty Services */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12"
        >
          <h3 className="text-[var(--color-navy)] text-2xl font-bold mb-6 text-center">
            Specialty <span className="text-[var(--color-orange)]">Moves</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
            {services.filter((service) => service.category !== "core").map((service, index) => {
              const Icon = iconMap[service.id] || FaBox;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="light-card p-5"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 flex items-center justify-center bg-[var(--color-orange)] text-white">
                      <Icon className="text-lg" />
                    </div>
                    <h4 className="text-[var(--color-navy)] font-semibold">{service.shortTitle}</h4>
                  </div>
                  <p className="text-[var(--color-gray)] text-sm leading-relaxed">
                    {service.benefit}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <button onClick={handleQuoteClick} className="btn btn-primary btn-lg">
            Select Service & Get Quote
          </button>
        </motion.div>
      </div>
    </section>
  );
}
