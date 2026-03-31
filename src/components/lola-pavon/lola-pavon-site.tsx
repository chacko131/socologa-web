"use client";

import { motion } from "framer-motion";
import { SiteHeader } from "./site-header";
import { PrimarySidebar } from "./primary-sidebar";
import { HeroSlider } from "./hero-slider";
import { SearchPanel } from "./search-panel";
import { SiteFooter } from "./site-footer";

export function LolaPavonSite() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Sidebars - Fixed on sides */}
      <PrimarySidebar />
      <SearchPanel />

      {/* Main Content - Centered with padding for sidebars */}
      <div className="flex-1 flex flex-col md:pl-12 md:pr-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <SiteHeader />
        </motion.div>

        {/* Hero Slider */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex-1"
        >
          <HeroSlider />
        </motion.div>

        {/* Footer */}
        <SiteFooter />
      </div>
    </div>
  );
}
