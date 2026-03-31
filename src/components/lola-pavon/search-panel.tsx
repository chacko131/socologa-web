"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X } from "lucide-react";

export function SearchPanel() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Sidebar Right - Fixed */}
      <div className={`fixed right-0 top-0 h-full z-30 transition-all duration-500 ${isOpen ? "w-80 md:w-96" : "w-0 md:w-12"}`}>
        {/* Toggle Button - Always visible on desktop */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`hidden md:flex absolute top-1/2 -translate-y-1/2 left-0 -translate-x-full z-40 bg-white w-10 h-20 items-center justify-center border border-r-0 border-[#eee] hover:bg-[#f5f5f5] transition-colors duration-300 ${isOpen ? "opacity-0 pointer-events-none" : "opacity-100"}`}
          aria-label={isOpen ? "Cerrar búsqueda" : "Abrir búsqueda"}
        >
          <Search size={18} strokeWidth={1} />
        </button>

        {/* Mobile Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden fixed right-0 top-1/2 -translate-y-1/2 z-40 bg-white w-10 h-20 flex items-center justify-center border border-r-0 border-[#eee] hover:bg-[#f5f5f5] transition-colors duration-300"
          aria-label={isOpen ? "Cerrar búsqueda" : "Abrir búsqueda"}
        >
          {isOpen ? <X size={18} strokeWidth={1} /> : <Search size={18} strokeWidth={1} />}
        </button>

        {/* Search Content */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ x: "100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="h-full bg-white overflow-y-auto border-l border-[#eee] relative"
            >
              {/* Close button inside */}
              <button
                onClick={() => setIsOpen(false)}
                className="hidden md:flex absolute top-4 left-4 p-2 hover:bg-[#f5f5f5] rounded-full transition-colors duration-300 z-50"
                aria-label="Cerrar búsqueda"
              >
                <X size={20} strokeWidth={1} />
              </button>

              <div className="p-6 pt-16 md:pt-6">
                {/* Instructions */}
                <p className="text-[11px] uppercase tracking-[0.1em] text-[rgba(18,18,18,0.5)] mb-6">
                  Escribe lo que buscas y dale a enter
                </p>

                {/* Search Form */}
                <form onSubmit={(e) => e.preventDefault()}>
                  <input
                    type="search"
                    placeholder="Buscar"
                    autoFocus
                    className="w-full border-b-2 border-[#eee] py-4 text-lg bg-transparent focus:outline-none focus:border-black transition-colors duration-300 placeholder:text-[rgba(18,18,18,0.3)]"
                  />
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
