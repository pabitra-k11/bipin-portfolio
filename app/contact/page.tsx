import { ContactForm } from "@/components/ContactForm";
import { ScrollReveal } from "@/components/ScrollReveal";
import { siteConfig } from "@/data/siteConfig";
import { Mail, MapPin, ArrowUpRight } from "lucide-react";
import { Instagram, WhatsApp } from "@/components/SocialIcons";

export const metadata = {
  title: "Contact",
  description: "Get in touch for wedding films, short form editing, commercial video production, or project inquiries."
};

export default function ContactPage() {
  return (
    <div className="w-full pt-32 pb-24">
      
      {/* Hero Header */}
      <section className="pb-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center space-y-6">
          <ScrollReveal>
            <span className="text-xs uppercase tracking-widest text-[#C8A96B] font-semibold">
              Start a Conversation
            </span>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <h1 className="text-5xl sm:text-7xl md:text-8xl font-serif-heading text-[#F5F3EF] tracking-tight">
              Let&apos;s Create Something <br className="hidden sm:inline" />
              <span className="gold-gradient-text italic font-serif">Meaningful.</span>
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <p className="text-base sm:text-xl text-[#A5A29D] font-light max-w-2xl mx-auto leading-relaxed">
              Tell me about your project, and let&apos;s create something worth remembering.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Main Form & Contact Channels Layout */}
      <section className="py-20 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Left Column: Direct Contact Details */}
            <ScrollReveal direction="left" className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <span className="text-xs uppercase tracking-widest text-[#C8A96B] font-semibold">
                  Direct Contact
                </span>
                <h2 className="text-3xl md:text-4xl font-serif-heading text-[#F5F3EF]">
                  Prefer direct message? Reach out directly.
                </h2>
                <p className="text-xs sm:text-sm text-[#A5A29D] font-light leading-relaxed">
                  Available for wedding films, short form edits, commercial projects, and remote editing collaborations worldwide.
                </p>
              </div>

              {/* Contact Cards */}
              <div className="space-y-4 pt-2">
                
                {/* Email */}
                <a
                  href={`mailto:${siteConfig.email}`}
                  data-cursor="EMAIL"
                  className="group flex items-center space-x-4 p-5 rounded-2xl bg-[#111111] border border-white/10 hover:border-[#C8A96B]/50 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#161616] border border-white/10 flex items-center justify-center text-[#C8A96B] group-hover:border-[#C8A96B] transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="flex-grow">
                    <p className="text-[11px] uppercase tracking-widest text-[#A5A29D]">Email Inquiry</p>
                    <p className="text-sm font-semibold text-[#F5F3EF] group-hover:text-[#C8A96B] transition-colors">
                      {siteConfig.email}
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#A5A29D] group-hover:text-[#C8A96B] transition-colors" />
                </a>

                {/* WhatsApp */}
                <a
                  href={siteConfig.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="WHATSAPP"
                  className="group flex items-center space-x-4 p-5 rounded-2xl bg-[#111111] border border-white/10 hover:border-[#C8A96B]/50 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#161616] border border-white/10 flex items-center justify-center text-[#C8A96B] group-hover:border-[#C8A96B] transition-colors">
                    <WhatsApp className="w-5 h-5" />
                  </div>
                  <div className="flex-grow">
                    <p className="text-[11px] uppercase tracking-widest text-[#A5A29D]">WhatsApp Chat</p>
                    <p className="text-sm font-semibold text-[#F5F3EF] group-hover:text-[#C8A96B] transition-colors">
                      {siteConfig.phone}
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#A5A29D] group-hover:text-[#C8A96B] transition-colors" />
                </a>

                {/* Instagram */}
                <a
                  href={siteConfig.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="INSTAGRAM"
                  className="group flex items-center space-x-4 p-5 rounded-2xl bg-[#111111] border border-white/10 hover:border-[#C8A96B]/50 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#161616] border border-white/10 flex items-center justify-center text-[#C8A96B] group-hover:border-[#C8A96B] transition-colors">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <div className="flex-grow">
                    <p className="text-[11px] uppercase tracking-widest text-[#A5A29D]">Instagram Direct</p>
                    <p className="text-sm font-semibold text-[#F5F3EF] group-hover:text-[#C8A96B] transition-colors">
                      Follow & DM
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#A5A29D] group-hover:text-[#C8A96B] transition-colors" />
                </a>

                {/* Location */}
                <div className="flex items-center space-x-4 p-5 rounded-2xl bg-[#111111] border border-white/10">
                  <div className="w-12 h-12 rounded-xl bg-[#161616] border border-white/10 flex items-center justify-center text-[#C8A96B]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-widest text-[#A5A29D]">Studio Location</p>
                    <p className="text-sm font-semibold text-[#F5F3EF]">
                      {siteConfig.location}
                    </p>
                  </div>
                </div>

              </div>
            </ScrollReveal>

            {/* Right Column: Contact Form */}
            <ScrollReveal direction="right" className="lg:col-span-7">
              <ContactForm />
            </ScrollReveal>

          </div>
        </div>
      </section>

    </div>
  );
}
