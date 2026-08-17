"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { VideoPlayerModal } from "./VideoPlayerModal";
import { ScrollReveal } from "./ScrollReveal";

export function VideoShowcase() {
  const [isPlaying, setIsPlaying] = useState(false);

  const featuredVideo = {
    title: "Forever Begins Here — Official Wedding Film 4K",
    poster: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1920&auto=format&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
  };

  return (
    <section className="py-24 bg-[#0A0A0A] border-t border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Heading */}
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest text-[#C8A96B] font-semibold">
            Featured Reel
          </span>
          <h2 className="text-4xl md:text-6xl font-serif-heading text-[#F5F3EF] tracking-tight">
            Watch the Story
          </h2>
          <p className="text-sm md:text-base text-[#A5A29D] font-light leading-relaxed">
            Experience our signature storytelling approach where sound design, color science, and emotion converge seamlessly.
          </p>
        </ScrollReveal>

        {/* Large Video Player Frame */}
        <ScrollReveal delay={0.2} className="relative w-full max-w-5xl mx-auto">
          <div
            className="relative aspect-video w-full rounded-3xl overflow-hidden bg-[#111111] border border-white/10 shadow-2xl group cursor-pointer"
            data-cursor="PLAY"
            onClick={() => setIsPlaying(true)}
          >
            <Image
              src={featuredVideo.poster}
              alt={featuredVideo.title}
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="object-cover group-hover:scale-105 transition-transform duration-1000 ease-out brightness-90 group-hover:brightness-100"
            />

            {/* Dark Vignette Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-black/20 to-transparent" />

            {/* Play Button Trigger */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                {/* Glowing ring animation */}
                <div className="absolute -inset-4 rounded-full bg-[#C8A96B]/20 animate-ping opacity-75" />
                
                <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full bg-[#C8A96B] text-[#0A0A0A] flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:bg-[#D8B97B] transition-all duration-300">
                  <Play className="w-8 h-8 md:w-10 md:h-10 fill-[#0A0A0A] translate-x-1" />
                </div>
              </div>
            </div>

            {/* Video Title Overlay */}
            <div className="absolute bottom-6 left-6 right-6 md:bottom-10 md:left-10 md:right-10 flex items-end justify-between z-10 pointer-events-none">
              <div>
                <span className="text-[11px] font-semibold tracking-widest text-[#C8A96B] uppercase">
                  Cinematic Master 4K
                </span>
                <h3 className="text-xl md:text-3xl font-serif-heading text-[#F5F3EF] mt-1">
                  {featuredVideo.title}
                </h3>
              </div>
              <span className="hidden sm:inline-block px-4 py-1.5 rounded-full text-xs font-mono text-[#F5F3EF] bg-black/60 border border-white/10 backdrop-blur-md">
                04:30
              </span>
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Video Modal Player */}
      <VideoPlayerModal
        isOpen={isPlaying}
        onClose={() => setIsPlaying(false)}
        videoUrl={featuredVideo.videoUrl}
        title={featuredVideo.title}
      />
    </section>
  );
}
