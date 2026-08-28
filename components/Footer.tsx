import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { ArrowUpRight } from "lucide-react";
import { Instagram, Youtube, Vimeo, WhatsApp } from "@/components/SocialIcons";

export function Footer() {
  return (
    <footer className="bg-[#F3EFE6] border-t border-[#E5DFD3] text-[#66625B] pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#E5DFD3]">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-6">
            <Link href="/" className="inline-block text-2xl font-serif-heading text-[#1C1C1C] tracking-tight hover:text-[#B81D24] transition-colors">
              {siteConfig.name}
            </Link>
            <p className="text-sm leading-relaxed max-w-sm text-[#66625B]">
              {siteConfig.subtagline}
            </p>
            <div className="flex items-center space-x-4 pt-2">
              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-white border border-[#E5DFD3] flex items-center justify-center text-[#1C1C1C] hover:border-[#B81D24] hover:text-[#B81D24] transition-colors shadow-sm"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-10 h-10 rounded-full bg-white border border-[#E5DFD3] flex items-center justify-center text-[#1C1C1C] hover:border-[#B81D24] hover:text-[#B81D24] transition-colors shadow-sm"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.socials.vimeo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Vimeo"
                className="w-10 h-10 rounded-full bg-white border border-[#E5DFD3] flex items-center justify-center text-[#1C1C1C] hover:border-[#B81D24] hover:text-[#B81D24] transition-colors shadow-sm"
              >
                <Vimeo className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-full bg-white border border-[#E5DFD3] flex items-center justify-center text-[#1C1C1C] hover:border-[#B81D24] hover:text-[#B81D24] transition-colors shadow-sm"
              >
                <WhatsApp className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-xs uppercase tracking-widest font-semibold text-[#1C1C1C]">Navigation</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-[#B81D24] transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#B81D24] transition-colors">About</Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-[#B81D24] transition-colors">Projects</Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#B81D24] transition-colors">Services</Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-[#B81D24] transition-colors">Blog</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#B81D24] transition-colors">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Contact Direct */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-xs uppercase tracking-widest font-semibold text-[#1C1C1C]">Get in Touch</h3>
            <p className="text-sm text-[#66625B]">
              Available for wedding films, commercial edits, reels, and remote post-production projects worldwide.
            </p>
            <div className="pt-2">
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center space-x-2 text-sm text-[#B81D24] hover:text-[#9C151B] font-medium transition-colors"
              >
                <span>{siteConfig.email}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#66625B]">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p className="mt-4 sm:mt-0">Cinematic Video Editing & Post-Production Studio</p>
        </div>
      </div>
    </footer>
  );
}
