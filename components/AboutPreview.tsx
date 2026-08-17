import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { ScrollReveal } from "./ScrollReveal";

const specialties = [
  "Wedding Films",
  "Wedding Highlights",
  "Instagram Reels",
  "YouTube Shorts",
  "Brand Videos",
  "Event Films"
];

export function AboutPreview() {
  return (
    <section className="py-24 bg-[#111111] border-t border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Image Stack */}
          <ScrollReveal direction="left" className="lg:col-span-6 relative">
            <div className="relative aspect-[4/5] w-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=1200&auto=format&fit=crop"
                alt="Video editor suite and timeline editing"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center filter brightness-90 hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-60" />
            </div>

            {/* Overlapping Floating Badge */}
            <div className="absolute -bottom-8 -right-4 sm:bottom-6 sm:-right-6 bg-[#161616]/95 border border-[#C8A96B]/40 p-6 rounded-2xl backdrop-blur-xl shadow-2xl max-w-xs hidden sm:block">
              <div className="flex items-center space-x-4">
                <span className="text-3xl font-serif-heading text-[#C8A96B] font-bold">8+</span>
                <div>
                  <p className="text-xs font-semibold text-[#F5F3EF]">Years of Storytelling</p>
                  <p className="text-[11px] text-[#A5A29D]">Across 150+ Cinematic Edits</p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column: Copy & Experience */}
          <ScrollReveal direction="right" className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-widest text-[#C8A96B] font-semibold">
                Behind the Frames
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif-heading text-[#F5F3EF] tracking-tight leading-tight">
                Transforming real moments into visual cinema.
              </h2>
            </div>

            <p className="text-base text-[#A5A29D] font-light leading-relaxed">
              I&apos;m a professional video editor and visual storyteller focused on transforming real moments into cinematic experiences. I believe every film should feel rhythmic, intentional, and deeply emotional.
            </p>

            {/* Specialties Grid */}
            <div className="space-y-3 pt-2">
              <p className="text-xs uppercase tracking-widest text-[#F5F3EF] font-semibold">
                Core Editing Expertise
              </p>
              <div className="grid grid-cols-2 gap-3">
                {specialties.map((item) => (
                  <div key={item} className="flex items-center space-x-2 text-xs text-[#A5A29D]">
                    <CheckCircle2 className="w-4 h-4 text-[#C8A96B]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="pt-4">
              <Link
                href="/about"
                data-cursor="ABOUT"
                className="inline-flex items-center space-x-2 px-8 py-4 rounded-full bg-[#161616] border border-[#C8A96B]/40 text-[#F5F3EF] text-xs font-semibold uppercase tracking-widest hover:border-[#C8A96B] hover:text-[#C8A96B] transition-all duration-300 shadow-xl"
              >
                <span>More About Me</span>
                <ArrowUpRight className="w-4 h-4 text-[#C8A96B]" />
              </Link>
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
}
