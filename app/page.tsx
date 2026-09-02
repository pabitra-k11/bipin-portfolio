import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Hero } from "@/components/Hero";
import { ProjectGrid } from "@/components/ProjectGrid";
import { VideoShowcase } from "@/components/VideoShowcase";
import { AboutPreview } from "@/components/AboutPreview";
import { ServiceCard } from "@/components/ServiceCard";
import { ProcessSection } from "@/components/ProcessSection";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";
import { SocialShowcase } from "@/components/SocialShowcase";
import { FinalCTA } from "@/components/FinalCTA";
import { ScrollReveal } from "@/components/ScrollReveal";
import { services } from "@/data/services";

export default function HomePage() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <Hero />

      {/* Selected Work (Featured Projects) Section */}
      <section id="projects" className="py-24 bg-[#FAF8F5] border-t border-[#E5DFD3] relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-widest text-[#B81D24] font-semibold">
                Portfolio Showcase
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-syne uppercase tracking-widest text-[#1C1C1C]">
                Selected Work
              </h2>
              <p className="text-sm md:text-base text-[#66625B] font-light max-w-xl">
                A collection of stories, moments and visuals crafted with intention.
              </p>
            </div>

            <Link
              href="/projects"
              data-cursor="VIEW ALL"
              className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-white border border-[#E5DFD3] text-xs font-semibold uppercase tracking-widest text-[#1C1C1C] hover:border-[#B81D24] hover:text-[#B81D24] transition-all duration-300"
            >
              <span>Explore All Projects</span>
              <ArrowUpRight className="w-4 h-4 text-[#B81D24]" />
            </Link>
          </ScrollReveal>

          {/* Project Grid */}
          <ProjectGrid limit={6} showFilters={true} />
        </div>
      </section>

      {/* Video Showcase Section */}
      <VideoShowcase />

      {/* About Preview Section */}
      <AboutPreview />

      {/* Services Preview Section */}
      {/* 
      <section className="py-24 bg-[#F3EFE6] border-t border-[#E5DFD3] relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-widest text-[#B81D24] font-semibold">
                Services & Capabilities
              </span>
              <h2 className="text-4xl md:text-6xl font-serif-heading text-[#1C1C1C] tracking-tight">
                What I Create
              </h2>
              <p className="text-sm md:text-base text-[#66625B] font-light max-w-xl">
                Tailored video post-production services designed for couples, creators, and modern brands.
              </p>
            </div>

            <Link
              href="/services"
              data-cursor="SERVICES"
              className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-white border border-[#E5DFD3] text-xs font-semibold uppercase tracking-widest text-[#1C1C1C] hover:border-[#B81D24] hover:text-[#B81D24] transition-all duration-300"
            >
              <span>View All Services</span>
              <ArrowUpRight className="w-4 h-4 text-[#B81D24]" />
            </Link>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.slice(0, 6).map((service, idx) => (
              <ScrollReveal key={service.id} delay={idx * 0.1}>
                <ServiceCard service={service} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
      */}

      {/* Process Section */}
      {/* <ProcessSection /> */}

      {/* Testimonials Section */}
      {/* <TestimonialCarousel /> */}

      {/* Social Showcase Section */}
      {/* <SocialShowcase /> */}

      {/* Final CTA Banner */}
      <FinalCTA />
    </div>
  );
}
