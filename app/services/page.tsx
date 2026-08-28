"use client";

import { useState } from "react";
import Link from "next/link";
import { services, faqs } from "@/data/services";
import { ServiceCard } from "@/components/ServiceCard";
import { ScrollReveal } from "@/components/ScrollReveal";
import { FinalCTA } from "@/components/FinalCTA";
import { ChevronDown, ArrowUpRight, HelpCircle } from "lucide-react";

export default function ServicesPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="w-full pt-32">
      {/* Header */}
      <section className="pb-16 border-b border-[#E5DFD3]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center space-y-6">
          <ScrollReveal>
            <span className="text-xs uppercase tracking-widest text-[#B81D24] font-semibold">
              Post-Production Offerings
            </span>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <h1 className="text-5xl sm:text-7xl md:text-8xl font-serif-heading text-[#1C1C1C] tracking-tight">
              Services & <span className="text-[#B81D24] italic font-serif">Capabilities.</span>
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <p className="text-base sm:text-xl text-[#66625B] font-light max-w-2xl mx-auto leading-relaxed">
              Comprehensive cinematic video editing, color grading, and audio mastering for luxury wedding studios, creators, and brands.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <ScrollReveal key={service.id} delay={idx * 0.1}>
                <ServiceCard service={service} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="py-24 bg-[#F3EFE6] border-t border-[#E5DFD3]">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <ScrollReveal className="text-center space-y-4 mb-16">
            <span className="text-xs uppercase tracking-widest text-[#B81D24] font-semibold flex items-center justify-center space-x-2">
              <HelpCircle className="w-4 h-4 text-[#B81D24]" />
              <span>Got Questions?</span>
            </span>
            <h2 className="text-4xl md:text-6xl font-serif-heading text-[#1C1C1C]">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-[#66625B] font-light">
              Everything you need to know about starting a post-production project together.
            </p>
          </ScrollReveal>

          {/* Accordion */}
          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <ScrollReveal key={index} delay={index * 0.05}>
                  <div className="bg-white border border-[#E5DFD3] rounded-2xl overflow-hidden transition-colors shadow-sm">
                    <button
                      onClick={() => toggleFaq(index)}
                      className="w-full p-6 text-left flex items-center justify-between space-x-4 focus:outline-none"
                    >
                      <span className="text-base sm:text-lg font-serif-heading text-[#1C1C1C]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#B81D24] transition-transform duration-300 flex-shrink-0 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-6 text-xs sm:text-sm text-[#66625B] font-light leading-relaxed border-t border-[#E5DFD3] pt-4">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <p className="text-xs text-[#66625B]">
              Have a custom project requirement not listed above?{" "}
              <Link href="/contact" className="text-[#B81D24] font-semibold hover:underline">
                Let&apos;s discuss your vision
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <FinalCTA />
    </div>
  );
}
