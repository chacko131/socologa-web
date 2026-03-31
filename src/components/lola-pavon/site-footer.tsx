"use client";

import { motion } from "framer-motion";

export function SiteFooter() {
  return (
    <footer className="py-8 border-t border-[#eee] mt-auto">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-center text-xs text-[rgba(18,18,18,0.5)]"
      >
        <p>
          © {new Date().getFullYear()} Lola Pavón · Psicóloga General Sanitaria
        </p>
        <p className="mt-2 text-[rgba(18,18,18,0.4)]">
          Diseñado con amor y dedicación
        </p>
      </motion.div>
    </footer>
  );
}
