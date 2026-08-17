import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";

export function FinalCTA() {
  return (
    <section className="relative py-32 bg-[#0A0A0A] border-t border-white/10 overflow-hidden flex items-center justify-center">
      
      {/* Background Image Layer with Cinematic Overlay */}
      <div className="absolute inset-0 z-0 opacity-30 mix-blend-luminosity">
        <div
          className="w-full h-full bg-cover bg-center filter brightness-50 contrast-125"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1920&auto=format&fit=crop')`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-transparent" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-8">
        <ScrollReveal>
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#111111]/80 border border-[#C8A96B]/40 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-[#C8A96B]" />
            <span className="text-[11px] font-semibold tracking-widest uppercase text-[#C8A96B]">
              Let&apos;s Create Visual Magic
            </span>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-serif-heading text-[#F5F3EF] tracking-tight leading-tight">
            Have a story worth <span className="gold-gradient-text italic font-serif">telling?</span>
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <p className="text-base sm:text-xl text-[#A5A29D] font-light max-w-2xl mx-auto leading-relaxed">
            Let&apos;s turn your raw footage and moments into something you&apos;ll want to watch again and again.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.4} className="pt-4">
          <Link
            href="/contact"
            data-cursor="START"
            className="inline-flex items-center space-x-3 px-10 py-5 rounded-full bg-[#C8A96B] text-[#0A0A0A] font-bold text-xs uppercase tracking-widest hover:bg-[#D8B97B] transition-all duration-300 shadow-2xl hover:shadow-[#C8A96B]/30"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
