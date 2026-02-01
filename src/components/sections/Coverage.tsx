"use client";

import { motion } from "framer-motion";
import { coverageAreas, coverageRegions, specialtyRoutes } from "@/lib/data/coverage";

export default function Coverage() {
  return (
    <section id="coverage" className="section section-alt">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-[var(--color-navy)] mb-4">
            UAE <span className="text-[var(--color-orange)]">Coverage</span> Map
          </h2>
          <p className="text-[var(--color-gray)] text-lg max-w-3xl mx-auto">
            We operate across all Emirates with dedicated crews for residential, corporate, and specialty moves.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="light-card p-6">
            <h3 className="text-[var(--color-navy)] font-bold text-lg mb-4">Emirates Covered</h3>
            <ul className="space-y-2 text-[var(--color-gray)] text-sm">
              {coverageRegions.map((region) => (
                <li key={region} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[var(--color-orange)]" />
                  {region}
                </li>
              ))}
            </ul>
          </div>

          <div className="light-card p-6">
            <h3 className="text-[var(--color-navy)] font-bold text-lg mb-4">Key Areas in Dubai</h3>
            <ul className="grid grid-cols-2 gap-2 text-[var(--color-gray)] text-sm">
              {coverageAreas.map((area) => (
                <li key={area} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[var(--color-orange)]" />
                  {area}
                </li>
              ))}
            </ul>
          </div>

          <div className="light-card p-6">
            <h3 className="text-[var(--color-navy)] font-bold text-lg mb-4">Specialty Routes</h3>
            <ul className="space-y-3 text-[var(--color-gray)] text-sm">
              {specialtyRoutes.map((route) => (
                <li key={route} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[var(--color-orange)]" />
                  {route}
                </li>
              ))}
            </ul>
            <div className="mt-6 text-[var(--color-gray-light)] text-xs">
              Dedicated customs & freight support for international shipments.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
