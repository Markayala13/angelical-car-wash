"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const images = [
  { src: "/images/gallery/project-09.png", alt: "Tesla Model 3 detailed exterior", span: "col-span-2 row-span-2" },
  { src: "/images/gallery/project-07.png", alt: "Sedan foam wash in progress", span: "col-span-1 row-span-1" },
  { src: "/images/gallery/project-03.png", alt: "Fresh ceramic coating water beads closeup", span: "col-span-1 row-span-1" },
  { src: "/images/gallery/project-05.png", alt: "Professional hand polishing car hood", span: "col-span-1 row-span-2" },
  { src: "/images/gallery/project-01.png", alt: "Toyota Prius clean exterior after detailing", span: "col-span-1 row-span-1" },
  { src: "/images/gallery/project-06.png", alt: "Clean interior dashboard and leather seats", span: "col-span-1 row-span-1" },
  { src: "/images/gallery/project-11.png", alt: "Interior before and after deep clean", span: "col-span-2 row-span-1" },
  { src: "/images/gallery/project-02.png", alt: "White Tesla front view freshly washed", span: "col-span-1 row-span-1" },
  { src: "/images/gallery/project-10.png", alt: "Truck interior full detail", span: "col-span-1 row-span-1" },
  { src: "/images/gallery/project-08.png", alt: "White van exterior mirror shine", span: "col-span-1 row-span-2" },
  { src: "/images/gallery/project-04.png", alt: "Wheel and tire detail closeup", span: "col-span-1 row-span-1" },
  { src: "/images/gallery/project-12.png", alt: "Dashboard before and after cleaning", span: "col-span-2 row-span-1" },
];

export function ProjectGallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const openLightbox = useCallback((index: number) => setLightbox(index), []);
  const closeLightbox = useCallback(() => setLightbox(null), []);

  const goNext = useCallback(() => {
    setLightbox((prev) => (prev !== null ? (prev + 1) % images.length : null));
  }, []);

  const goPrev = useCallback(() => {
    setLightbox((prev) =>
      prev !== null ? (prev - 1 + images.length) % images.length : null
    );
  }, []);

  return (
    <>
      {/* Masonry Grid */}
      <div className="grid auto-rows-[180px] grid-cols-2 gap-2 sm:auto-rows-[200px] sm:gap-3 md:auto-rows-[220px] md:grid-cols-3 lg:auto-rows-[240px] lg:grid-cols-4 lg:gap-4">
        {images.map((img, i) => (
          <motion.button
            key={img.src}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            viewport={{ once: true }}
            onClick={() => openLightbox(i)}
            className={`group relative cursor-pointer overflow-hidden rounded-xl ${img.span}`}
            aria-label={`View ${img.alt}`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 rounded-xl border border-white/0 transition-all duration-300 group-hover:border-white/10" />
            <div className="pointer-events-none absolute inset-0 bg-black/0 transition-all duration-300 group-hover:bg-black/10" />
          </motion.button>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm"
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-4 max-h-[85vh] max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={images[lightbox].src}
                alt={images[lightbox].alt}
                width={1200}
                height={800}
                className="max-h-[85vh] w-auto rounded-2xl object-contain"
                priority
              />
            </motion.div>

            <button
              onClick={closeLightbox}
              className="absolute right-4 top-4 cursor-pointer rounded-full bg-white/10 p-3 text-white backdrop-blur-sm transition-colors duration-200 hover:bg-white/20"
              aria-label="Close lightbox"
            >
              <X className="h-6 w-6" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 cursor-pointer rounded-full bg-white/10 p-3 text-white backdrop-blur-sm transition-colors duration-200 hover:bg-white/20"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer rounded-full bg-white/10 p-3 text-white backdrop-blur-sm transition-colors duration-200 hover:bg-white/20"
              aria-label="Next image"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-4 py-2 text-sm text-white/70 backdrop-blur-sm">
              {lightbox + 1} / {images.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
