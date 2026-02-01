"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { HiX } from "react-icons/hi";
import { FaWhatsapp } from "react-icons/fa";
import { getWhatsAppLink } from "@/lib/data/contact";
import { moveTypes } from "@/lib/data/services";
import { trackFormSubmission } from "@/lib/tracking";

// Form validation schema
const quoteSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  whatsapp: z.string().min(9, "Please enter a valid WhatsApp number"),
  moveType: z.string().min(1, "Please select a move type"),
  pickup: z.string().min(2, "Please enter pickup location"),
  destination: z.string().min(2, "Please enter destination"),
  date: z.string().min(1, "Please select a preferred date"),
});

type QuoteFormData = z.infer<typeof quoteSchema>;

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function QuoteModal({ isOpen, onClose }: QuoteModalProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<QuoteFormData>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      name: "",
      whatsapp: "",
      moveType: "",
      pickup: "",
      destination: "",
      date: "",
    },
  });

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Handle ESC key to close modal
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleEscape);
    }
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  const onSubmit = (data: QuoteFormData) => {
    // Track form submission
    trackFormSubmission("quote_modal", data.moveType);
    
    // Get the label for the move type
    const moveTypeLabel = moveTypes.find(m => m.value === data.moveType)?.label || data.moveType;
    
    // Generate WhatsApp link with form data
    const whatsappLink = getWhatsAppLink(
      moveTypeLabel,
      data.pickup,
      data.destination,
      data.date,
      data.name
    );
    
    // Open WhatsApp in new tab
    window.open(whatsappLink, "_blank");
    
    // Reset form and close modal
    reset();
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="modal-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            className="modal-content"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-[var(--color-gray-muted)]">
              <div>
                <h3 className="text-xl font-bold text-[var(--color-navy)]">
                  Get a Free Quote
                </h3>
                <p className="text-sm text-[var(--color-gray)]">
                  Fill in your details and we&apos;ll respond fast
                </p>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 flex items-center justify-center text-[var(--color-gray)] hover:text-[var(--color-navy)] hover:bg-[var(--color-background-alt)] transition-colors"
                aria-label="Close modal"
              >
                <HiX className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-5">
              {/* Name */}
              <div>
                <label htmlFor="name" className="label">
                  Your Name *
                </label>
                <input
                  id="name"
                  type="text"
                  {...register("name")}
                  className={`input ${errors.name ? "input-error" : ""}`}
                  placeholder="John Doe"
                />
                {errors.name && (
                  <p className="error-message">{errors.name.message}</p>
                )}
              </div>

              {/* WhatsApp */}
              <div>
                <label htmlFor="whatsapp" className="label">
                  WhatsApp Number *
                </label>
                <input
                  id="whatsapp"
                  type="tel"
                  {...register("whatsapp")}
                  className={`input ${errors.whatsapp ? "input-error" : ""}`}
                  placeholder="+971 55 123 4567"
                />
                {errors.whatsapp && (
                  <p className="error-message">{errors.whatsapp.message}</p>
                )}
              </div>

              {/* Move Type */}
              <div>
                <label htmlFor="moveType" className="label">
                  Move Type *
                </label>
                <select
                  id="moveType"
                  {...register("moveType")}
                  className={`input select ${errors.moveType ? "input-error" : ""}`}
                >
                  <option value="">Select move type</option>
                  {moveTypes.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
                {errors.moveType && (
                  <p className="error-message">{errors.moveType.message}</p>
                )}
              </div>

              {/* Pickup Location */}
              <div>
                <label htmlFor="pickup" className="label">
                  Pickup Location *
                </label>
                <input
                  id="pickup"
                  type="text"
                  {...register("pickup")}
                  className={`input ${errors.pickup ? "input-error" : ""}`}
                  placeholder="e.g., Dubai Marina"
                />
                {errors.pickup && (
                  <p className="error-message">{errors.pickup.message}</p>
                )}
              </div>

              {/* Destination */}
              <div>
                <label htmlFor="destination" className="label">
                  Destination *
                </label>
                <input
                  id="destination"
                  type="text"
                  {...register("destination")}
                  className={`input ${errors.destination ? "input-error" : ""}`}
                  placeholder="e.g., Downtown Dubai"
                />
                {errors.destination && (
                  <p className="error-message">{errors.destination.message}</p>
                )}
              </div>

              {/* Date */}
              <div>
                <label htmlFor="date" className="label">
                  Preferred Date *
                </label>
                <input
                  id="date"
                  type="date"
                  {...register("date")}
                  className={`input ${errors.date ? "input-error" : ""}`}
                  min={new Date().toISOString().split("T")[0]}
                />
                {errors.date && (
                  <p className="error-message">{errors.date.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-whatsapp w-full justify-center btn-lg"
              >
                <FaWhatsapp className="text-xl" />
                {isSubmitting ? "Sending..." : "Send via WhatsApp"}
              </button>

              <p className="text-xs text-center text-[var(--color-gray)]">
                Your details will be sent via WhatsApp for a quick response
              </p>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
