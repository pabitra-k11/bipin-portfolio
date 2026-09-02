import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Cpu, Award, Clock, HeartHandshake } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { FinalCTA } from "@/components/FinalCTA";
import { siteConfig } from "@/data/siteConfig";

export const metadata = {
  title: "About",
  description: "Learn more about my creative philosophy, editing tools, and approach to cinematic video storytelling."
};

const whyChooseMe = [
  {
    title: "Story-First Editing",
    description: "Every cut, transition, and audio wave is placed with narrative purpose, prioritizing emotional impact."
  },
  {
    title: "Cinematic Pacing",
    description: "Balancing fast energetic moments with quiet, breathable pauses so viewers remain captivated."
  },
  {
    title: "Attention to Detail",
    description: "Sub-frame precision edits, seamless dialogue cleaning, and hand-crafted sound effects."
  },
  {
    title: "Professional Color Grading",
    description: "Film emulation, natural skin tone preservation, and cinematic LUT development tailored to your vision."
  },
  {
    title: "Emotional Storytelling",
    description: "Weaving vows, speeches, and ambient atmosphere into an unrepeatable audio-visual journey."
  },
  {
    title: "Clear Communication",
    description: "Direct status updates, structured review links, and responsive feedback management."
  },
  {
    title: "Reliable Delivery",
    description: "Strict adherence to agreed timelines and master renders formatted for every destination platform."
  }
];

const tools = [
  { name: "DaVinci Resolve Studio", category: "Color Grading & Editing" },
  { name: "Adobe Premiere Pro", category: "Assembly & Multi-Cam Cut" },
  { name: "Adobe After Effects", category: "Motion Graphics & Compositing" },
  { name: "Logic Pro X / Audition", category: "Sound Design & Audio Mastering" },
  { name: "Dehancer / FilmConvert", category: "35mm Film Grain Emulation" },
  { name: "Frame.io", category: "Real-time Client Collaboration" }
];

export default function AboutPage() {
  return (
    <div className="w-full pt-32">
      {/* Hero Header */}
      <section className="pb-20 border-b border-[#E5DFD3]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <ScrollReveal className="max-w-4xl space-y-6">
            <span className="text-xs uppercase tracking-widest text-[#B81D24] font-semibold">
              Creative Philosophy & Background
            </span>
            <h1 className="text-5xl sm:text-7xl md:text-8xl font-serif-heading text-[#1C1C1C] tracking-tight leading-[0.95]">
              More Than Editing. <br />
              <span className="text-[#B81D24] italic font-serif">It&apos;s Storytelling.</span>
            </h1>
            <p className="text-lg md:text-xl text-[#66625B] font-light max-w-2xl leading-relaxed">
              I transform raw footage into emotional visual experiences. From royal destination weddings to high-retention social media reels.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Main Philosophy & BTS Section */}
      <section className="py-24 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left Image Stack */}
            <ScrollReveal direction="left" className="lg:col-span-6 space-y-6">
              <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden border border-[#E5DFD3] shadow-md">
                <Image
                  src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=1200&auto=format&fit=crop"
                  alt="Post-production suite timeline"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="relative aspect-square w-full rounded-2xl overflow-hidden border border-[#E5DFD3]">
                  <Image
                    src="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=600&auto=format&fit=crop"
                    alt="Behind the scenes filming"
                    fill
                    sizes="25vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-square w-full rounded-2xl overflow-hidden border border-[#E5DFD3]">
                  <Image
                    src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=600&auto=format&fit=crop"
                    alt="Color grading console"
                    fill
                    sizes="25vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </ScrollReveal>

            {/* Right Story Copy */}
            <ScrollReveal direction="right" className="lg:col-span-6 space-y-8">
              <div className="space-y-4">
                <span className="text-xs uppercase tracking-widest text-[#B81D24] font-semibold">
                  My Story
                </span>
                <h2 className="text-3xl md:text-5xl font-serif-heading text-[#1C1C1C]">
                  Crafting cinematic rhythm frame by frame.
                </h2>
              </div>

              <div className="space-y-4 text-sm md:text-base text-[#66625B] font-light leading-relaxed">
                <p>
                  I started my journey with a deep passion for cinema and sound. Over the past 8+ years, I&apos;ve edited over 150+ films ranging from intimate royal wedding celebrations in Rajasthan to fast-paced viral reels viewed by millions on Instagram.
                </p>
                <p>
                  To me, editing isn&apos;t just cutting clips to music. It&apos;s about uncovering the soul of a moment. When editing a wedding film, I spend hours listening to speeches and vows to build a narrative foundation before touching a single video clip.
                </p>
                <p>
                  Whether working with independent filmmakers, luxury wedding studios, or modern digital brands, my goal remains constant: deliver a final edit that evokes genuine goosebumps.
                </p>
              </div>

              {/* Stats Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-[#E5DFD3]">
                {siteConfig.stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="text-2xl font-serif-heading font-bold text-[#B81D24]">{stat.value}</p>
                    <p className="text-[11px] text-[#66625B]">{stat.label}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>

          </div>
        </div>
      </section>

      {/* Why Work With Me Section */}
      {/* 
      <section className="py-24 bg-[#F3EFE6] border-t border-[#E5DFD3]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <ScrollReveal className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase tracking-widest text-[#B81D24] font-semibold">
              The Advantage
            </span>
            <h2 className="text-4xl md:text-6xl font-serif-heading text-[#1C1C1C]">
              Why Work With Me?
            </h2>
            <p className="text-sm text-[#66625B] font-light">
              Here is what sets my post-production workflow apart for clients worldwide.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseMe.map((item, idx) => (
              <ScrollReveal key={item.title} delay={idx * 0.1}>
                <div className="bg-white border border-[#E5DFD3] hover:border-[#B81D24]/50 p-8 rounded-2xl h-full space-y-4 transition-all duration-300 shadow-sm">
                  <div className="w-10 h-10 rounded-full bg-[#FAF8F5] border border-[#E5DFD3] flex items-center justify-center text-[#B81D24]">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-serif-heading text-[#1C1C1C]">{item.title}</h3>
                  <p className="text-xs text-[#66625B] font-light leading-relaxed">{item.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
      */}

      {/* Software & Tools Section */}
      <section className="py-24 bg-[#FAF8F5] border-t border-[#E5DFD3]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <ScrollReveal className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase tracking-widest text-[#B81D24] font-semibold">
              Professional Suite
            </span>
            <h2 className="text-4xl md:text-6xl font-serif-heading text-[#1C1C1C]">
              Software & Hardware Tools
            </h2>
            <p className="text-sm text-[#66625B] font-light">
              Powered by industry-standard post-production technology for pristine 4K color, audio, and motion.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((tool, idx) => (
              <ScrollReveal key={tool.name} delay={idx * 0.1}>
                <div className="flex items-center space-x-4 bg-white border border-[#E5DFD3] p-6 rounded-2xl shadow-sm">
                  <div className="w-12 h-12 rounded-xl bg-[#FAF8F5] border border-[#E5DFD3] flex items-center justify-center text-[#B81D24]">
                    <Cpu className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-[#1C1C1C]">{tool.name}</h3>
                    <p className="text-xs text-[#66625B]">{tool.category}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      {/* <FinalCTA /> */}
    </div>
  );
}
