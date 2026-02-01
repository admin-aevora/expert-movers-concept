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
          className="text-center mb-12"
        >
          <h2 className="text-[var(--color-navy)] mb-4">
            Coverage Area
          </h2>
          <p className="text-[var(--color-gray)] text-base max-w-xl mx-auto">
            Serving all Emirates with dedicated teams.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 text-center">
          {coverageRegions.map((region, index) => (
            <motion.div
              key={region}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="light-card py-4 px-3"
            >
              <span className="text-[var(--color-navy)] font-medium text-sm">{region}</span>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center text-[var(--color-gray-light)] text-xs mt-8"
        >
          Including all major areas: Dubai Marina, Business Bay, JLT, Palm Jumeirah, Downtown, and more.
        </motion.p>
      </div>
    </section>
  );
}
