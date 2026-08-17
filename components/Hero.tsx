"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowDown, Play, Sparkles } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

interface HeroProps {
  onPlayReel?: () => void;
}

export function Hero({ onPlayReel }: HeroProps) {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-[#0A0A0A] pt-20">
      
      {/* Background Video / Image Layer */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1920&auto=format&fit=crop"
          className="w-full h-full object-cover scale-105 filter brightness-75 transition-all duration-1000"
        >
          <source
            src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
            type="video/mp4"
          />
        </video>

        {/* Cinematic Vignette & Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/60 to-black/40" />
        <div className="absolute inset-0 bg-radial-vignette opacity-80" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 text-center flex flex-col items-center justify-center space-y-8">
        
        {/* Eyebrow Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#111111]/80 border border-[#C8A96B]/30 backdrop-blur-md"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#C8A96B]" />
          <span className="text-[11px] font-semibold tracking-widest uppercase text-[#C8A96B]">
            VIDEO EDITOR • WEDDING FILMS • SHORT FORM
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-serif-heading text-[#F5F3EF] tracking-tight leading-[0.95] max-w-4xl"
        >
          Stories worth <br className="hidden sm:inline" />
          <span className="gold-gradient-text italic font-serif">remembering.</span>
        </motion.h1>

        {/* Subtitle Copy */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-base sm:text-xl text-[#A5A29D] max-w-2xl font-light leading-relaxed"
        >
          {siteConfig.subtagline}
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 pt-4 w-full sm:w-auto"
        >
          <Link
            href="/projects"
            data-cursor="WORK"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#C8A96B] text-[#0A0A0A] font-semibold text-xs uppercase tracking-widest hover:bg-[#D8B97B] transition-all duration-300 shadow-xl hover:shadow-[#C8A96B]/20"
          >
            View My Work
          </Link>

          <Link
            href="/contact"
            data-cursor="LET'S TALK"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#111111]/80 border border-white/20 text-[#F5F3EF] font-semibold text-xs uppercase tracking-widest hover:border-[#C8A96B] hover:text-[#C8A96B] backdrop-blur-md transition-all duration-300"
          >
            Let&apos;s Create Together
          </Link>

          {onPlayReel && (
            <button
              onClick={onPlayReel}
              data-cursor="PLAY"
              className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest text-[#F5F3EF] hover:text-[#C8A96B] pt-2 sm:pt-0 transition-colors"
            >
              <div className="w-9 h-9 rounded-full bg-[#C8A96B]/20 border border-[#C8A96B]/50 flex items-center justify-center text-[#C8A96B]">
                <Play className="w-3.5 h-3.5 fill-[#C8A96B]" />
              </div>
              <span>Watch Reel</span>
            </button>
          )}
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center space-y-2 pointer-events-none"
      >
        <span className="text-[10px] tracking-widest uppercase text-[#A5A29D]">Scroll to Explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="p-1 rounded-full border border-white/20 text-[#C8A96B]"
        >
          <ArrowDown className="w-3.5 h-3.5" />
        </motion.div>
      </motion.div>
    </section>
  );
}
