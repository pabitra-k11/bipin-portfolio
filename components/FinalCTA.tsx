import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";

export function FinalCTA() {
  return null;
  /*
  return (
    <section className="relative py-32 bg-[#F3EFE6] border-t border-[#E5DFD3] overflow-hidden flex items-center justify-center">
      
      {/* Background Image Layer with Cinematic Overlay *\/}
      <div className="absolute inset-0 z-0 opacity-20 mix-blend-luminosity">
        <div
          className="w-full h-full bg-cover bg-center filter brightness-50 contrast-125"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1920&auto=format&fit=crop')`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#F3EFE6] via-[#F3EFE6]/80 to-transparent" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-8">
        <ScrollReveal>
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#FAF8F5]/80 border border-[#B81D24]/40 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-[#B81D24]" />
            <span className="text-[11px] font-semibold tracking-widest uppercase text-[#B81D24]">
              Let&apos;s Create Visual Magic
            </span>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-serif-heading text-[#1C1C1C] tracking-tight leading-tight">
            Have a story worth <span className="text-[#B81D24] italic font-serif">telling?</span>
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <p className="text-base sm:text-xl text-[#66625B] font-light max-w-2xl mx-auto leading-relaxed">
            Let&apos;s turn your raw footage and moments into something you&apos;ll want to watch again and again.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.4} className="pt-4">
          <Link
            href="/contact"
            data-cursor="START"
            className="inline-flex items-center space-x-3 px-10 py-5 rounded-full bg-[#B81D24] text-white font-bold text-xs uppercase tracking-widest hover:bg-[#9C151B] transition-all duration-300 shadow-lg hover:shadow-[#B81D24]/20"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
  */
}
