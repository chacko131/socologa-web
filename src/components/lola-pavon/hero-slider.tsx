"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

interface Post {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  categories: string[];
  author: string;
  href: string;
}

const posts: Post[] = [
  {
    id: 1,
    title: "Narrativas corporales",
    excerpt: "Cuando el cuerpo nos habla",
    image: "/images/post1.png",
    categories: ["Ajuste creativo", "Cuerpo", "Mecanismo de defensa", "Psicología", "Terapia"],
    author: "Lola Pavon",
    href: "#",
  },
  {
    id: 2,
    title: "Hospitalización y Pérdida por Covid-19",
    excerpt: "Guía y vídeos basados en la generosa aportación de much@s profesionales que en estas semanas han volcado sus conocimientos en las redes.",
    image: "/images/post2.png",
    categories: ["Covid19", "Duelo", "Psicología"],
    author: "Lola Pavon",
    href: "#",
  },
  {
    id: 3,
    title: "Duelo Perinatal",
    excerpt: "Pérdidas y duelos clandestinos. Manejo expectante en la muerte de mi primera hija.",
    image: "/images/post3.png",
    categories: ["Duelo perinatal", "Psicología", "Psicología perinatal"],
    author: "Lola Pavon",
    href: "#",
  },
  {
    id: 4,
    title: "Sigue",
    excerpt: "No sientas. No pienses. Sigue.",
    image: "/images/post4.png",
    categories: ["Psicología", "Terapia"],
    author: "Lola Pavon",
    href: "#",
  },
  {
    id: 5,
    title: "Niñ@s interiores protegiéndose. Ajustes creativos.",
    excerpt: "Del automatismo a la comprensión.",
    image: "/images/post5.png",
    categories: ["Ajuste creativo", "Mecanismo de defensa", "Niñ@ interior", "Psicología", "Terapia"],
    author: "Lola Pavon",
    href: "#",
  },
];

// Additional posts for masonry grid
const masonryPosts: Post[] = [
  {
    id: 6,
    title: "Las veces que haga falta",
    excerpt: "A veces sí, es cansado",
    image: "/images/post1.png",
    categories: ["Día a día en la consulta", "herramientas", "Psicología", "Recursos", "Terapia"],
    author: "Lola Pavon",
    href: "#",
  },
  {
    id: 7,
    title: "¿Herramientas o conciencia?",
    excerpt: "¿De qué me sirve tener un destornillador si no se qué tornillo está flojo?",
    image: "/images/post2.png",
    categories: ["Ejercicio", "herramientas", "Psicología", "Recursos", "Terapia"],
    author: "Lola Pavon",
    href: "#",
  },
  {
    id: 8,
    title: "Narrativas corporales",
    excerpt: "Cuando el cuerpo nos habla",
    image: "/images/post3.png",
    categories: ["Ajuste creativo", "Cuerpo", "Mecanismo de defensa"],
    author: "Lola Pavon",
    href: "#",
  },
  {
    id: 9,
    title: "Hospitalización y Pérdida",
    excerpt: "Guía y vídeos para profesionales",
    image: "/images/post4.png",
    categories: ["Covid19", "Duelo", "Psicología"],
    author: "Lola Pavon",
    href: "#",
  },
];

export function HeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? "100%" : "-100%",
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? "100%" : "-100%",
      opacity: 0,
    }),
  };

  const paginate = useCallback((newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex((prevIndex) => {
      let nextIndex = prevIndex + newDirection;
      if (nextIndex < 0) nextIndex = posts.length - 1;
      if (nextIndex >= posts.length) nextIndex = 0;
      return nextIndex;
    });
  }, []);

  // Auto-play
  useEffect(() => {
    const interval = setInterval(() => {
      paginate(1);
    }, 5000);
    return () => clearInterval(interval);
  }, [paginate]);

  const goToSlide = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  return (
    <div className="relative w-full">
      {/* Hero Slider */}
      <div className="relative h-[50vh] md:h-[60vh] lg:h-[70vh] overflow-hidden">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.4 },
            }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={1}
            onDragEnd={(e, { offset, velocity }) => {
              const swipe = Math.abs(offset.x) * velocity.x;
              if (swipe < -10000) {
                paginate(1);
              } else if (swipe > 10000) {
                paginate(-1);
              }
            }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <article className="flex flex-col lg:flex-row items-center gap-6 lg:gap-12 px-6 md:px-12 lg:px-20 max-w-6xl mx-auto w-full">
              {/* Image */}
              <div className="relative w-full lg:w-1/2 h-[200px] md:h-[280px] lg:h-[350px] overflow-hidden">
                <motion.div
                  initial={{ scale: 1.1 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 5 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={posts[currentIndex].image}
                    alt={posts[currentIndex].title}
                    fill
                    className="object-cover"
                    priority
                  />
                </motion.div>
              </div>

              {/* Content */}
              <div className="w-full lg:w-1/2 text-center lg:text-left">
                {/* Categories */}
                <div className="mb-3">
                  <span className="text-[10px] uppercase tracking-[0.15em] text-[rgba(18,18,18,0.5)]">
                    {posts[currentIndex].categories.slice(0, 3).join(", ")}
                  </span>
                </div>

                {/* Title */}
                <h2 className="text-xl md:text-2xl lg:text-3xl mb-3 leading-tight font-normal">
                  <a
                    href={posts[currentIndex].href}
                    className="text-black hover:text-[rgba(0,0,0,0.4)] transition-colors duration-300"
                  >
                    {posts[currentIndex].title}
                  </a>
                </h2>

                {/* Author */}
                <p className="text-[10px] uppercase tracking-[0.1em] text-[rgba(18,18,18,0.5)] mb-3">
                  Publicado por <span className="text-black">{posts[currentIndex].author}</span>
                </p>

                {/* Excerpt */}
                <p className="text-sm text-[rgba(18,18,18,0.7)] mb-5 max-w-md mx-auto lg:mx-0">
                  {posts[currentIndex].excerpt}
                </p>

                {/* Read More */}
                <a
                  href={posts[currentIndex].href}
                  className="inline-block text-[11px] uppercase tracking-[0.15em] text-black hover:text-[rgba(0,0,0,0.4)] transition-colors duration-300"
                >
                  Leer más
                </a>
              </div>
            </article>
          </motion.div>
        </AnimatePresence>

        {/* Dots Navigation */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">
          {posts.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2 h-2 rounded-full border transition-all duration-300 ${
                index === currentIndex
                  ? "bg-[#121212] border-[#121212] w-6"
                  : "bg-transparent border-[rgba(18,18,18,0.3)] hover:bg-[rgba(18,18,18,0.2)]"
              }`}
              aria-label={`Ir a slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Lines Decoration */}
      <div className="container mx-auto px-6 py-8 hidden md:block">
        <div className="flex justify-center gap-4">
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: 30 + Math.random() * 50 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="w-px bg-[#eee]"
            />
          ))}
        </div>
      </div>

      {/* Masonry Posts Grid */}
      <div className="container mx-auto px-6 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {masonryPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              className="group"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden mb-4">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              
              {/* Categories */}
              <div className="mb-2">
                <span className="text-[10px] uppercase tracking-[0.1em] text-[rgba(18,18,18,0.5)]">
                  {post.categories.slice(0, 2).join(", ")}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-base font-normal mb-2">
                <a
                  href={post.href}
                  className="text-black hover:text-[rgba(0,0,0,0.4)] transition-colors duration-300"
                >
                  {post.title}
                </a>
              </h3>

              {/* Excerpt */}
              <p className="text-sm text-[rgba(18,18,18,0.6)] mb-3">
                {post.excerpt}
              </p>

              {/* Read More */}
              <a
                href={post.href}
                className="text-[10px] uppercase tracking-[0.1em] text-black hover:text-[rgba(0,0,0,0.4)] transition-colors duration-300"
              >
                Leer más
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
