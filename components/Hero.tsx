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
    <section className="relative w-full min-h-screen flex flex-col items-center justify-center bg-[#FAF8F5] pt-28 pb-16 px-6 md:px-12 overflow-hidden">
      
      {/* Main Classic Poster Container (inspired by Image 1) */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="w-full max-w-6xl bg-[#F6F3EC] border border-[#E5DFD3] rounded-3xl p-6 md:p-8 flex flex-col space-y-8 shadow-[0_15px_40px_-20px_rgba(0,0,0,0.06)] relative z-10"
      >
        
        {/* Landscape Video Banner */}
        <div className="relative w-full aspect-[21/9] rounded-2xl overflow-hidden bg-[#EAE5DA] border border-[#DDD9D0] group">
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1920&auto=format&fit=crop"
            className="w-full h-full object-cover filter brightness-[0.9] contrast-[1.05] transition-all duration-1000 group-hover:scale-[1.02]"
          >
            <source
              src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
              type="video/mp4"
            />
          </video>
          
          {/* Subtle color grading overlay */}
          <div className="absolute inset-0 bg-[#B81D24]/5 mix-blend-color" />
          
          {/* Play Overlay */}
          {onPlayReel && (
            <button
              onClick={onPlayReel}
              data-cursor="PLAY"
              className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/20 transition-colors"
            >
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-[#FAF8F5] border border-[#E5DFD3] flex items-center justify-center text-[#B81D24] shadow-2xl hover:scale-110 transition-transform duration-300">
                <Play className="w-6 h-6 md:w-8 md:h-8 fill-[#B81D24] translate-x-0.5" />
              </div>
            </button>
          )}

          {/* Top Right Mini Button just like screenshot */}
          <div className="absolute top-4 right-4 bg-[#FAF8F5]/90 backdrop-blur-sm border border-[#E5DFD3] rounded-full p-2.5 shadow-md flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-[#B81D24]" />
          </div>
        </div>

        {/* Big Editorial Title Area (Image 1 style) */}
        <div className="w-full flex flex-col space-y-4 pt-2">
          {/* Huge Red Title */}
          <h1 className="text-5xl sm:text-7xl md:text-[8rem] lg:text-[9.5rem] font-serif-heading font-bold text-[#B81D24] tracking-tight leading-[0.8] text-center w-full select-none uppercase">
            PORT<span className="italic font-normal lowercase">folio</span>
          </h1>

          {/* Footer of the Poster Card */}
          <div className="w-full flex flex-col sm:flex-row items-center justify-between pt-4 border-t border-[#DDD9D0] text-[10px] sm:text-xs uppercase tracking-widest text-[#66625B] font-semibold gap-2">
            <div>
              BY {siteConfig.name} • {siteConfig.role}
            </div>
            <div>
              {siteConfig.location} • EST. 2018
            </div>
          </div>
        </div>
      </motion.div>

      {/* Subtagline & Quick CTA Buttons below the card */}
      <div className="w-full max-w-4xl mx-auto text-center mt-12 space-y-8 z-10">
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-base sm:text-lg text-[#66625B] font-light leading-relaxed max-w-2xl mx-auto"
        >
          {siteConfig.subtagline}
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
        >
          <Link
            href="/projects"
            data-cursor="WORK"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#B81D24] text-white font-bold text-xs uppercase tracking-widest hover:bg-[#9C151B] transition-all duration-300 shadow-xl shadow-[#B81D24]/10 hover:shadow-[#B81D24]/20"
          >
            Explore Selected Work
          </Link>
          <Link
            href="/contact"
            data-cursor="LET'S TALK"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#FAF8F5] border border-[#DDD9D0] text-[#1C1C1C] font-bold text-xs uppercase tracking-widest hover:border-[#B81D24] hover:text-[#B81D24] transition-all duration-300"
          >
            Start a Project
          </Link>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-1 pointer-events-none opacity-50">
        <ArrowDown className="w-4 h-4 text-[#B81D24] animate-bounce" />
      </div>
    </section>
  );
}
