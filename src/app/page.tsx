"use client";

import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileActionBar from "@/components/layout/MobileActionBar";
import Analytics from "@/components/layout/Analytics";
import Hero from "@/components/sections/Hero";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Services from "@/components/sections/Services";
import HowItWorks from "@/components/sections/HowItWorks";
import Testimonials from "@/components/sections/Testimonials";
import Pricing from "@/components/sections/Pricing";
import FinalCTA from "@/components/sections/FinalCTA";
import Coverage from "@/components/sections/Coverage";
import QuoteModal from "@/components/ui/QuoteModal";

export default function Home() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);

  const openQuoteModal = () => setIsQuoteModalOpen(true);
  const closeQuoteModal = () => setIsQuoteModalOpen(false);

  return (
    <>
      <Analytics />
      <Header onOpenQuoteModal={openQuoteModal} />
      
      <main>
        <Hero onOpenQuoteModal={openQuoteModal} />
        <WhyChooseUs onOpenQuoteModal={openQuoteModal} />
        <Services onOpenQuoteModal={openQuoteModal} />
        <Coverage />
        <HowItWorks onOpenQuoteModal={openQuoteModal} />
        <Testimonials />
        <Pricing onOpenQuoteModal={openQuoteModal} />
        <FinalCTA onOpenQuoteModal={openQuoteModal} />
      </main>
      
      <Footer />
      <MobileActionBar onOpenQuoteModal={openQuoteModal} />
      
      {/* Quote Modal */}
      <QuoteModal isOpen={isQuoteModalOpen} onClose={closeQuoteModal} />
    </>
  );
}
