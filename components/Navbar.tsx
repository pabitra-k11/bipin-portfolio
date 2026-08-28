"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Services", href: "/services" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" }
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile drawer when route changes
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#FAF8F5]/85 backdrop-blur-md border-b border-black/5 py-4 shadow-md"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Brand Logo */}
        <Link
          href="/"
          data-cursor="HOME"
          className="group flex items-center space-x-2 text-xl tracking-wider font-bold text-[#1C1C1C]"
        >
          <span className="font-serif-heading text-2xl tracking-tight text-[#1C1C1C] group-hover:text-[#B81D24] transition-colors duration-300">
            {siteConfig.name}
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#B81D24] inline-block animate-pulse" />
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`relative text-xs tracking-widest uppercase transition-colors duration-300 ${
                  isActive ? "text-[#B81D24] font-semibold" : "text-[#66625B] hover:text-[#1C1C1C]"
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#B81D24]"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA Button */}
        <div className="hidden md:flex items-center">
          <Link
            href="/contact"
            data-cursor="WORK"
            className="group relative inline-flex items-center space-x-2 px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-[#FAF8F5] border border-[#B81D24] text-[#B81D24] hover:bg-[#B81D24] hover:text-white transition-all duration-300 shadow-sm"
          >
            <span>Let&apos;s Work Together</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#B81D24] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle Navigation Menu"
          className="md:hidden p-2 text-[#1C1C1C] hover:text-[#B81D24] focus:outline-none transition-colors"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="md:hidden bg-[#FAF8F5]/95 backdrop-blur-xl border-b border-black/5 px-6 py-8 overflow-hidden"
          >
            <div className="flex flex-col space-y-6">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`text-lg font-serif-heading tracking-wide transition-colors ${
                      isActive ? "text-[#B81D24] pl-2 border-l-2 border-[#B81D24]" : "text-[#66625B] hover:text-[#1C1C1C]"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}

              <div className="pt-4 border-t border-black/5">
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="w-full inline-flex items-center justify-center space-x-2 py-3.5 px-6 rounded-full text-sm font-semibold tracking-wider uppercase bg-[#B81D24] text-white hover:bg-[#9C151B] transition-colors"
                >
                  <span>Let&apos;s Work Together</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
