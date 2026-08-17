import { Service } from "@/data/services";
import { Film, Sparkles, Smartphone, PlaySquare, Video, Briefcase, Layers, ArrowUpRight } from "lucide-react";
import Link from "next/link";

interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const renderIcon = (name: string) => {
    switch (name) {
      case "Film":
        return <Film className="w-5 h-5 text-[#C8A96B]" />;
      case "Sparkles":
        return <Sparkles className="w-5 h-5 text-[#C8A96B]" />;
      case "Smartphone":
        return <Smartphone className="w-5 h-5 text-[#C8A96B]" />;
      case "PlaySquare":
        return <PlaySquare className="w-5 h-5 text-[#C8A96B]" />;
      case "Video":
        return <Video className="w-5 h-5 text-[#C8A96B]" />;
      case "Briefcase":
        return <Briefcase className="w-5 h-5 text-[#C8A96B]" />;
      default:
        return <Layers className="w-5 h-5 text-[#C8A96B]" />;
    }
  };

  return (
    <div className="group relative bg-[#111111] border border-white/10 hover:border-[#C8A96B]/40 rounded-2xl p-8 flex flex-col justify-between transition-all duration-500 hover:shadow-2xl">
      
      {/* Header Number & Icon */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <span className="text-3xl font-serif-heading font-bold text-[#C8A96B]/60 group-hover:text-[#C8A96B] transition-colors">
            {service.number}
          </span>
          <div className="w-10 h-10 rounded-full bg-[#161616] border border-white/10 flex items-center justify-center group-hover:border-[#C8A96B]/50 transition-colors">
            {renderIcon(service.iconName)}
          </div>
        </div>

        {/* Title & Description */}
        <div>
          <h3 className="text-2xl font-serif-heading text-[#F5F3EF] group-hover:text-[#C8A96B] transition-colors">
            {service.title}
          </h3>
          <p className="text-xs text-[#C8A96B] font-mono mt-1">{service.subtitle}</p>
          <p className="text-xs text-[#A5A29D] font-light leading-relaxed mt-3">
            {service.description}
          </p>
        </div>

        {/* Deliverables List */}
        <div className="pt-4 border-t border-white/5 space-y-2">
          <p className="text-[11px] uppercase tracking-widest text-[#F5F3EF] font-semibold">Included Deliverables</p>
          <ul className="space-y-1.5">
            {service.deliverables.slice(0, 3).map((item, idx) => (
              <li key={idx} className="text-xs text-[#A5A29D] flex items-center space-x-2">
                <span className="w-1 h-1 rounded-full bg-[#C8A96B]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Footer Link */}
      <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between">
        <span className="text-[11px] text-[#A5A29D]">Custom Options Available</span>
        <Link
          href="/contact"
          className="inline-flex items-center space-x-1 text-xs uppercase tracking-widest text-[#C8A96B] font-semibold hover:text-[#D8B97B] transition-colors"
        >
          <span>Inquire</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
