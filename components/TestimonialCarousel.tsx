"use client";

import { useState } from "react";
import Image from "next/image";
import { testimonials } from "@/data/testimonials";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ScrollReveal } from "./ScrollReveal";

export function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentIndex];

  return (
    <section className="py-24 bg-[#F3EFE6] border-t border-[#E5DFD3] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest text-[#B81D24] font-semibold">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-6xl font-serif-heading text-[#1C1C1C] tracking-tight">
            Kind Words
          </h2>
          <p className="text-sm text-[#66625B] font-light">
            Feedback from couples, studio directors, and brands I&apos;ve collaborated with.
          </p>
        </ScrollReveal>

        {/* Carousel Container */}
        <div className="relative max-w-4xl mx-auto bg-white border border-[#E5DFD3] p-8 md:p-14 rounded-3xl shadow-md">
          <Quote className="w-12 h-12 text-[#B81D24]/20 absolute top-8 left-8" />

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="space-y-8 relative z-10"
            >
              <p className="text-lg md:text-2xl font-serif-heading text-[#1C1C1C] leading-relaxed italic">
                &ldquo;{current.quote}&rdquo;
              </p>

              <div className="flex items-center space-x-4 pt-4 border-t border-[#E5DFD3]">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#B81D24]/50 flex-shrink-0">
                  <Image
                    src={current.avatar}
                    alt={current.name}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-[#1C1C1C]">{current.name}</h4>
                  <p className="text-xs text-[#B81D24]">{current.role} • {current.projectType}</p>
                  <p className="text-[11px] text-[#66625B]">{current.location}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-[#E5DFD3]">
            <div className="flex space-x-2">
              {testimonials.map((t, idx) => (
                <button
                   key={t.id}
                   onClick={() => setCurrentIndex(idx)}
                   aria-label={`Go to slide ${idx + 1}`}
                   className={`h-1.5 rounded-full transition-all duration-300 ${
                     idx === currentIndex ? "w-8 bg-[#B81D24]" : "w-2 bg-black/10 hover:bg-black/20"
                   }`}
                />
              ))}
            </div>

            <div className="flex space-x-3">
              <button
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="w-10 h-10 rounded-full bg-[#FAF8F5] border border-[#E5DFD3] flex items-center justify-center text-[#1C1C1C] hover:border-[#B81D24] hover:text-[#B81D24] transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                aria-label="Next testimonial"
                className="w-10 h-10 rounded-full bg-[#FAF8F5] border border-[#E5DFD3] flex items-center justify-center text-[#1C1C1C] hover:border-[#B81D24] hover:text-[#B81D24] transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
