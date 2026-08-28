"use client";

import { useState } from "react";
import Image from "next/image";
import { Play, ArrowUpRight } from "lucide-react";
import { Instagram } from "@/components/SocialIcons";
import { siteConfig } from "@/data/siteConfig";
import { VideoPlayerModal } from "./VideoPlayerModal";
import { ScrollReveal } from "./ScrollReveal";

const reels = [
  {
    id: "reel-1",
    title: "Sunset Wedding Vows in Udaipur",
    category: "Wedding Moments",
    thumbnail: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
  },
  {
    id: "reel-2",
    title: "Urban Streetwear Fashion Cut",
    category: "Instagram Reels",
    thumbnail: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"
  },
  {
    id: "reel-3",
    title: "Color Grading Timeline Breakdown",
    category: "Behind The Scenes",
    thumbnail: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=800&auto=format&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"
  },
  {
    id: "reel-4",
    title: "High-Speed Beach Celebration",
    category: "Short Videos",
    thumbnail: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800&auto=format&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
  }
];

export function SocialShowcase() {
  const [activeVideo, setActiveVideo] = useState<{ url: string; title: string } | null>(null);

  return (
    <section className="py-24 bg-[#FAF8F5] border-t border-[#E5DFD3] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-widest text-[#B81D24] font-semibold">
              Short-Form Content
            </span>
            <h2 className="text-4xl md:text-6xl font-serif-heading text-[#1C1C1C] tracking-tight">
              More Stories
            </h2>
          </div>

          <a
            href={siteConfig.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="INSTAGRAM"
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-white border border-[#E5DFD3] text-xs font-semibold uppercase tracking-widest text-[#1C1C1C] hover:border-[#B81D24] hover:text-[#B81D24] transition-all duration-300 shadow-sm"
          >
            <Instagram className="w-4 h-4 text-[#B81D24]" />
            <span>Follow My Work</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </ScrollReveal>

        {/* Reels Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reels.map((reel, idx) => (
            <ScrollReveal key={reel.id} delay={idx * 0.1}>
              <div
                className="group relative aspect-[9/16] w-full rounded-2xl overflow-hidden bg-[#FAF8F5] border border-[#E5DFD3] shadow-lg cursor-pointer"
                data-cursor="PLAY"
                onClick={() => setActiveVideo({ url: reel.videoUrl, title: reel.title })}
              >
                <Image
                  src={reel.thumbnail}
                  alt={reel.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700 brightness-90 group-hover:brightness-95"
                />

                {/* Dark Gradient Overlay for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 opacity-80" />

                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-2.5 py-1 rounded-full text-[9px] uppercase tracking-wider font-semibold bg-[#FAF8F5]/90 border border-[#E5DFD3] text-[#B81D24] backdrop-blur-md">
                    {reel.category}
                  </span>
                </div>

                {/* Center Play Icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-[#B81D24] text-white flex items-center justify-center shadow-md scale-90 group-hover:scale-110 group-hover:bg-[#9C151B] transition-all duration-300">
                    <Play className="w-5 h-5 fill-white translate-x-0.5" />
                  </div>
                </div>

                {/* Bottom Overlay Title */}
                <div className="absolute bottom-4 left-4 right-4 space-y-1">
                  <h3 className="text-sm font-semibold text-white leading-snug">
                    {reel.title}
                  </h3>
                  <span className="text-[10px] text-white/70">Click to watch preview</span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>

      {/* Video Modal Player */}
      <VideoPlayerModal
        isOpen={!!activeVideo}
        onClose={() => setActiveVideo(null)}
        videoUrl={activeVideo?.url || ""}
        title={activeVideo?.title}
      />
    </section>
  );
}
