import { ScrollReveal } from "./ScrollReveal";

const processSteps = [
  {
    number: "01",
    title: "DISCOVER",
    subtitle: "Understanding the Vision",
    description: "We analyze raw footage, review references, and establish the emotional narrative arc and music rhythm."
  },
  {
    number: "02",
    title: "EDIT",
    subtitle: "Crafting the Story",
    description: "Raw footage is organized into selects and sculpted into a compelling rough cut with synchronized audio."
  },
  {
    number: "03",
    title: "REFINE",
    subtitle: "Polish & Color Science",
    description: "Meticulous color grading, sound design layering, title graphics, and pacing refinements until perfect."
  },
  {
    number: "04",
    title: "DELIVER",
    subtitle: "Master Output Renders",
    description: "Final 4K ProRes files and mobile-optimized cuts delivered via cloud storage ready for global display."
  }
];

export function ProcessSection() {
  return (
    <section className="py-24 bg-[#0A0A0A] border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-xs uppercase tracking-widest text-[#C8A96B] font-semibold">
            Workflow & Philosophy
          </span>
          <h2 className="text-4xl md:text-6xl font-serif-heading text-[#F5F3EF] tracking-tight">
            From Footage to Story
          </h2>
          <p className="text-sm md:text-base text-[#A5A29D] font-light leading-relaxed">
            A structured, collaborative approach ensuring every frame serves the emotional vision of your project.
          </p>
        </ScrollReveal>

        {/* Process Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {processSteps.map((step, idx) => (
            <ScrollReveal key={step.number} delay={idx * 0.15}>
              <div className="relative bg-[#111111] border border-white/10 hover:border-[#C8A96B]/50 p-8 rounded-2xl h-full flex flex-col justify-between transition-all duration-500 hover:-translate-y-1">
                <div className="space-y-4">
                  <span className="text-4xl font-serif-heading font-bold text-[#C8A96B]">
                    {step.number}
                  </span>
                  <h3 className="text-xl font-serif-heading text-[#F5F3EF] tracking-wide">
                    {step.title}
                  </h3>
                  <p className="text-xs text-[#C8A96B] font-mono">{step.subtitle}</p>
                  <p className="text-xs text-[#A5A29D] font-light leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-white/5">
                  <span className="text-[10px] uppercase tracking-widest text-[#A5A29D]">
                    Step {idx + 1} of 4
                  </span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
