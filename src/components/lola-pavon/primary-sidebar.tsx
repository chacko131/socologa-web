"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Menu, X, ChevronDown, Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

interface MenuItem {
  label: string;
  href: string;
  children?: MenuItem[];
}

const menuItems: MenuItem[] = [
  { label: "Sobre mí", href: "#" },
  {
    label: "Servicios",
    href: "#",
    children: [
      { label: "Terapia", href: "#" },
      { label: "Asesoramiento a familias", href: "#" },
      { label: "Supervisión a profesionales", href: "#" },
      { label: "Actividad docente", href: "#" },
    ],
  },
  { label: "Blog", href: "#" },
  { label: "Prensa y Vídeos", href: "#" },
  { label: "Contacto", href: "#" },
];

const recentPosts = [
  { title: "Las veces que haga falta", href: "#" },
  { title: "¿Herramientas o conciencia?", href: "#" },
  { title: "Narrativas corporales", href: "#" },
];

const categories = [
  { name: "Ajuste creativo", count: 2 },
  { name: "Covid19", count: 1 },
  { name: "Cuerpo", count: 1 },
  { name: "Duelo", count: 1 },
  { name: "Duelo perinatal", count: 1 },
  { name: "Día a día en la consulta", count: 1 },
  { name: "Ejercicio", count: 1 },
  { name: "herramientas", count: 2 },
  { name: "Mecanismo de defensa", count: 2 },
  { name: "Niñ@ interior", count: 2 },
  { name: "Psicología", count: 8 },
  { name: "Psicología perinatal", count: 1 },
  { name: "Recursos", count: 2 },
  { name: "Terapia", count: 6 },
  { name: "Trauma", count: 1 },
];

export function PrimarySidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <>
      {/* Sidebar Left - Fixed */}
      <div className={`fixed left-0 top-0 h-full z-30 transition-all duration-500 ${isOpen ? "w-80 md:w-96" : "w-0 md:w-12"}`}>
        {/* Toggle Button - Always visible on desktop */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`hidden md:flex absolute top-1/2 -translate-y-1/2 right-0 translate-x-full z-40 bg-white w-10 h-20 items-center justify-center border border-l-0 border-[#eee] hover:bg-[#f5f5f5] transition-colors duration-300 ${isOpen ? "opacity-0 pointer-events-none" : "opacity-100"}`}
          aria-label={isOpen ? "Cerrar sidebar" : "Abrir sidebar"}
        >
          <Menu size={18} strokeWidth={1} />
        </button>

        {/* Mobile Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden fixed left-0 top-1/2 -translate-y-1/2 z-40 bg-white w-10 h-20 flex items-center justify-center border border-l-0 border-[#eee] hover:bg-[#f5f5f5] transition-colors duration-300"
          aria-label={isOpen ? "Cerrar sidebar" : "Abrir sidebar"}
        >
          {isOpen ? <X size={18} strokeWidth={1} /> : <Menu size={18} strokeWidth={1} />}
        </button>

        {/* Sidebar Content */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ x: "-100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "-100%", opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="h-full bg-white overflow-y-auto border-r border-[#eee] relative"
            >
              {/* Close button inside */}
              <button
                onClick={() => setIsOpen(false)}
                className="hidden md:flex absolute top-4 right-4 p-2 hover:bg-[#f5f5f5] rounded-full transition-colors duration-300 z-50"
                aria-label="Cerrar sidebar"
              >
                <X size={20} strokeWidth={1} />
              </button>

              <div className="p-6 pt-16 md:pt-6">
                {/* Profile Image */}
                <div className="mb-6">
                  <div className="relative w-full aspect-square max-w-[180px] mx-auto overflow-hidden rounded-full">
                    <Image
                      src="/images/profile.png"
                      alt="Lola Pavón"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Bio Text */}
                <div className="text-sm text-[rgba(18,18,18,0.8)] leading-relaxed mb-6 space-y-3">
                  <p>
                    El sentido de este espacio no es otro que facilitarte el contacto conmigo, para que puedas tener alguna información acerca de quien soy y de lo que hago.
                  </p>
                  <p>
                    Y hacerte saber que puedes consultarme sin compromiso cualquier duda o cuestión que necesites resolver.
                  </p>
                </div>

                {/* Recent Posts */}
                <div className="mb-6">
                  <h2 className="text-[11px] uppercase tracking-[0.15em] text-black mb-3 pb-2 border-b border-[#eee] font-sans">
                    Entradas recientes
                  </h2>
                  <ul className="space-y-2">
                    {recentPosts.map((post, index) => (
                      <li key={index}>
                        <a
                          href={post.href}
                          className="text-sm text-[#121212] hover:text-[rgba(18,18,18,0.4)] transition-colors duration-300"
                        >
                          {post.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Categories */}
                <div className="mb-6">
                  <h2 className="text-[11px] uppercase tracking-[0.15em] text-black mb-3 pb-2 border-b border-[#eee] font-sans">
                    Categorías
                  </h2>
                  <div className="flex flex-wrap gap-x-2 gap-y-1">
                    {categories.map((tag, index) => (
                      <a
                        key={index}
                        href="#"
                        className="text-xs text-[rgba(18,18,18,0.7)] hover:text-[#121212] transition-colors duration-300"
                        style={{ fontSize: `${Math.min(8 + tag.count, 14)}px` }}
                      >
                        {tag.name}
                        <span className="text-[rgba(18,18,18,0.4)]"> ({tag.count})</span>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Social Icons */}
                <div className="flex items-center gap-4 pt-2">
                  <a href="#" className="text-[#121212] hover:text-[rgba(18,18,18,0.4)] transition-colors duration-300">
                    <Facebook size={18} strokeWidth={1.5} />
                  </a>
                  <a href="#" className="text-[#121212] hover:text-[rgba(18,18,18,0.4)] transition-colors duration-300">
                    <Instagram size={18} strokeWidth={1.5} />
                  </a>
                  <a href="#" className="text-[#121212] hover:text-[rgba(18,18,18,0.4)] transition-colors duration-300">
                    <Linkedin size={18} strokeWidth={1.5} />
                  </a>
                  <a href="#" className="text-[#121212] hover:text-[rgba(18,18,18,0.4)] transition-colors duration-300">
                    <Twitter size={18} strokeWidth={1.5} />
                  </a>
                </div>
              </div>

              {/* Navigation - Inside Sidebar */}
              <div className="border-t border-[#eee] p-4">
                {/* Mobile Menu Toggle */}
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="w-full text-left text-[11px] uppercase tracking-[0.15em] text-black py-3 flex items-center justify-between"
                >
                  <span>{mobileMenuOpen ? "Cerrar" : "Menu"}</span>
                  {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
                </button>

                {/* Menu Items */}
                <AnimatePresence>
                  {mobileMenuOpen && (
                    <motion.nav
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <ul className="py-2">
                        {menuItems.map((item) => (
                          <li key={item.label} className="border-b border-[#eee] last:border-0">
                            <div className="flex items-center justify-between">
                              <a
                                href={item.href}
                                className="text-[11px] uppercase tracking-[0.1em] text-black hover:text-[rgba(0,0,0,0.4)] transition-colors duration-300 py-3 block flex-1"
                              >
                                {item.label}
                              </a>
                              {item.children && (
                                <button
                                  onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                                  className="p-2"
                                >
                                  <ChevronDown
                                    size={14}
                                    className={`transition-transform duration-300 ${openDropdown === item.label ? "rotate-180" : ""}`}
                                  />
                                </button>
                              )}
                            </div>
                            {item.children && (
                              <AnimatePresence>
                                {openDropdown === item.label && (
                                  <motion.ul
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    className="pl-4 overflow-hidden"
                                  >
                                    {item.children.map((child) => (
                                      <li key={child.label}>
                                        <a
                                          href={child.href}
                                          className="text-[10px] uppercase tracking-[0.1em] text-[rgba(18,18,18,0.7)] hover:text-[#121212] transition-colors duration-300 py-2 block"
                                        >
                                          {child.label}
                                        </a>
                                      </li>
                                    ))}
                                  </motion.ul>
                                )}
                              </AnimatePresence>
                            )}
                          </li>
                        ))}
                      </ul>
                    </motion.nav>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Desktop Navigation - Center */}
      <nav className="hidden lg:block fixed left-1/2 -translate-x-1/2 bottom-8 z-30">
        <motion.ul
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex items-center bg-white/95 backdrop-blur-sm border border-[#eee]"
        >
          {menuItems.map((item, index) => (
            <li key={item.label} className="relative group">
              <a
                href={item.href}
                className="relative inline-block text-[11px] uppercase tracking-[0.15em] text-black hover:text-[rgba(0,0,0,0.4)] transition-colors duration-300 px-5 py-4"
              >
                {item.label}
              </a>

              {/* Dropdown */}
              {item.children && (
                <ul className="absolute top-full left-0 bg-white border border-[#eee] min-w-[200px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                  {item.children.map((child) => (
                    <li key={child.label}>
                      <a
                        href={child.href}
                        className="block text-[11px] uppercase tracking-[0.1em] text-black hover:text-[rgba(0,0,0,0.4)] hover:bg-[#f5f5f5] transition-all duration-300 px-5 py-3"
                      >
                        {child.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
              
              {/* Separator */}
              {index < menuItems.length - 1 && (
                <span className="absolute right-0 top-1/2 -translate-y-1/2 w-px h-3 bg-[#eee]" />
              )}
            </li>
          ))}
        </motion.ul>
      </nav>
    </>
  );
}
