"use client";

import { motion } from "framer-motion";
import { FaClipboardList, FaCalculator, FaTruck, FaCheckCircle } from "react-icons/fa";
import { howItWorks } from "@/lib/data/services";
import { trackQuoteClick } from "@/lib/tracking";

interface HowItWorksProps {
  onOpenQuoteModal?: () => void;
}

// Icon mapping for each step
const stepIcons = [FaClipboardList, FaCalculator, FaTruck, FaCheckCircle];

export default function HowItWorks({ onOpenQuoteModal }: HowItWorksProps) {
  const handleQuoteClick = () => {
    trackQuoteClick("home", "how_it_works");
    onOpenQuoteModal?.();
  };

  return (
    <section className="section section-alt">
      <div className="container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="tech-line w-24 mx-auto mb-6" />
          <h2 className="mb-4">
            Moving Made <span className="text-[var(--color-orange)]">Easy</span>
          </h2>
          <p className="text-[var(--color-slate)] text-lg max-w-2xl mx-auto">
            4 simple steps to a stress-free move. We handle everything so you don&apos;t have to.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line - Desktop only */}
          <div className="hidden lg:block absolute top-16 left-[12%] right-[12%] h-0.5 bg-[var(--color-gray-muted)]" />
          
          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {howItWorks.map((step, index) => {
              const Icon = stepIcons[index];
              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="relative text-center"
                >
                  {/* Step number with icon */}
                  <div className="relative inline-flex flex-col items-center mb-6">
                    {/* Background circle for connection line */}
                    <div className="absolute top-0 w-20 h-20 bg-white z-0" />
                    
                    {/* Step number badge */}
                  <div className="step-number relative z-10 mb-3">
                      {step.step}
                    </div>
                    
                    {/* Icon */}
                  <div className="w-10 h-10 flex items-center justify-center bg-[var(--color-navy)] text-white">
                      <Icon className="text-lg" />
                    </div>
                  </div>
                  
                  {/* Content */}
                  <h4 className="text-lg font-bold mb-2 text-[var(--color-navy)]">
                    {step.title}
                  </h4>
                  <p className="text-[var(--color-gray)] text-sm leading-relaxed max-w-xs mx-auto">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-16"
        >
          <button onClick={handleQuoteClick} className="btn btn-primary btn-lg">
            Get Started Now
          </button>
        </motion.div>
      </div>
    </section>
  );
}
