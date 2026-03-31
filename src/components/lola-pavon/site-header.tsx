"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function SiteHeader() {
  return (
    <header className="site-header py-10 md:py-16 text-center">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="site-branding"
      >
        {/* Logo */}
        <a href="/" className="inline-block mb-4">
          <div className="relative w-20 h-20 md:w-28 md:h-28 lg:w-32 lg:h-32 mx-auto mb-5">
            <Image
              src="/images/logo.png"
              alt="Lola Pavón"
              fill
              className="object-contain"
              priority
              sizes="(max-width: 768px) 80px, 128px"
            />
          </div>
        </a>
        
        {/* Title */}
        <h1 className="text-2xl md:text-3xl lg:text-4xl mb-2 tracking-wide font-normal">
          <a href="/" className="text-black hover:text-[rgba(0,0,0,0.4)] transition-colors duration-300">
            Lola Pavón
          </a>
        </h1>
        
        {/* Description */}
        <p className="text-xs md:text-sm tracking-widest text-[rgba(18,18,18,0.6)] uppercase">
          Psicóloga General Sanitaria
        </p>
      </motion.div>
    </header>
  );
}
