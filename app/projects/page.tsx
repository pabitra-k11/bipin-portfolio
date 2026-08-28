import { ProjectGrid } from "@/components/ProjectGrid";
import { ScrollReveal } from "@/components/ScrollReveal";
import { FinalCTA } from "@/components/FinalCTA";

export const metadata = {
  title: "Projects",
  description: "Explore selected wedding films, commercial reels, event recaps, and short films."
};

export default function ProjectsPage() {
  return (
    <div className="w-full pt-32">
      {/* Header */}
      <section className="pb-16 border-b border-[#E5DFD3]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center space-y-6">
          <ScrollReveal>
            <span className="text-xs uppercase tracking-widest text-[#B81D24] font-semibold">
              Selected Portfolio
            </span>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <h1 className="text-5xl sm:text-7xl md:text-8xl font-serif-heading text-[#1C1C1C] tracking-tight">
              Visual <span className="text-[#B81D24] italic font-serif">Stories.</span>
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <p className="text-base sm:text-xl text-[#66625B] font-light max-w-2xl mx-auto leading-relaxed">
              Explore our complete collection of wedding films, social reels, brand stories, and short films.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Main Filterable Gallery */}
      <section className="py-20 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <ProjectGrid showFilters={true} />
        </div>
      </section>

      {/* Final CTA */}
      <FinalCTA />
    </div>
  );
}
