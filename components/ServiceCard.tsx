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
        return <Film className="w-5 h-5 text-[#B81D24]" />;
      case "Sparkles":
        return <Sparkles className="w-5 h-5 text-[#B81D24]" />;
      case "Smartphone":
        return <Smartphone className="w-5 h-5 text-[#B81D24]" />;
      case "PlaySquare":
        return <PlaySquare className="w-5 h-5 text-[#B81D24]" />;
      case "Video":
        return <Video className="w-5 h-5 text-[#B81D24]" />;
      case "Briefcase":
        return <Briefcase className="w-5 h-5 text-[#B81D24]" />;
      default:
        return <Layers className="w-5 h-5 text-[#B81D24]" />;
    }
  };

  return (
    <div className="group relative bg-white border border-[#E5DFD3] hover:border-[#B81D24]/40 rounded-2xl p-8 flex flex-col justify-between transition-all duration-500 hover:shadow-md">
      
      {/* Header Number & Icon */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <span className="text-3xl font-serif-heading font-bold text-[#B81D24]/60 group-hover:text-[#B81D24] transition-colors">
            {service.number}
          </span>
          <div className="w-10 h-10 rounded-full bg-[#FAF8F5] border border-[#E5DFD3] flex items-center justify-center group-hover:border-[#B81D24]/50 transition-colors">
            {renderIcon(service.iconName)}
          </div>
        </div>

        {/* Title & Description */}
        <div>
          <h3 className="text-2xl font-serif-heading text-[#1C1C1C] group-hover:text-[#B81D24] transition-colors">
            {service.title}
          </h3>
          <p className="text-xs text-[#B81D24] font-mono mt-1">{service.subtitle}</p>
          <p className="text-xs text-[#66625B] font-light leading-relaxed mt-3">
            {service.description}
          </p>
        </div>

        {/* Deliverables List */}
        <div className="pt-4 border-t border-[#E5DFD3] space-y-2">
          <p className="text-[11px] uppercase tracking-widest text-[#1C1C1C] font-semibold">Included Deliverables</p>
          <ul className="space-y-1.5">
            {service.deliverables.slice(0, 3).map((item, idx) => (
              <li key={idx} className="text-xs text-[#66625B] flex items-center space-x-2">
                <span className="w-1 h-1 rounded-full bg-[#B81D24]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Footer Link */}
      <div className="pt-6 mt-6 border-t border-[#E5DFD3] flex items-center justify-between">
        <span className="text-[11px] text-[#66625B]">Custom Options Available</span>
        <Link
          href="/contact"
          className="inline-flex items-center space-x-1 text-xs uppercase tracking-widest text-[#B81D24] font-semibold hover:text-[#9C151B] transition-colors"
        >
          <span>Inquire</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
