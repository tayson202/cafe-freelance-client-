"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ShoppingBag, ArrowUpRight, MapPin } from "lucide-react";
import { NAV_ITEMS, TELEMETRY_ITEMS } from "@/data/cafeData";
import { registerGsapPlugins } from "@/lib/gsap";
import NoirLogo from "@/components/NoirLogo";

interface NavbarProps {
  trayCount: number;
  onOpenTray: () => void;
}

export default function Navbar({ trayCount, onOpenTray }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const { gsap, ScrollTrigger } = registerGsapPlugins();

    const ctx = gsap.context(() => {
      const sectionIds = ["hero", ...NAV_ITEMS.map((item) => item.id)];
      sectionIds.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top 42%",
          end: "bottom 42%",
          onEnter: () => setActiveSection(id),
          onEnterBack: () => setActiveSection(id),
        });
      });
    });

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-[#1a120d]/90 backdrop-blur-xl border-b border-[#c59b63]/20 shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
            : "bg-gradient-to-b from-[#140d08]/90 via-[#140d08]/55 to-transparent border-b border-transparent"
        }`}
      >
        {/* Top Live Sensory Telemetry Bar */}
        <div
          className={`overflow-hidden transition-all duration-500 border-b border-[#c59b63]/15 bg-[#140d08]/95 ${
            isScrolled ? "max-h-0 opacity-0 border-b-0" : "max-h-9 opacity-100"
          }`}
        >
          <div className="max-w-[1440px] mx-auto px-5 md:px-10 h-9 flex items-center justify-between text-[10px] tracking-[0.2em] uppercase text-[#d2c4b5]/80">
            <div className="flex items-center gap-2 shrink-0">
              <span className="inline-block w-1.5 h-1.5 bg-[#ecbf84] rounded-full animate-pulse" />
              <span className="text-[#ecbf84] font-semibold">NOIR NEW CAIRO</span>
            </div>
            <div className="overflow-hidden flex-1 mx-6 hidden sm:block">
              <div className="animate-atelier-marquee gap-10 whitespace-nowrap">
                {[...TELEMETRY_ITEMS, ...TELEMETRY_ITEMS].map((item, idx) => (
                  <span key={idx} className="inline-flex items-center gap-4">
                    <span>{item}</span>
                    <span className="text-[#c59b63]/40">◆</span>
                  </span>
                ))}
              </div>
            </div>
            <span className="hidden lg:inline-flex items-center gap-1.5 text-[#9b8f81] shrink-0">
              <MapPin className="w-3 h-3 text-[#c59b63]" />
              NEW CAIRO OPEN · 09:00 — 23:00
            </span>
          </div>
        </div>

        {/* Main Navigation Row */}
        <nav
          aria-label="Primary Navigation"
          className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 h-18 md:h-20 flex items-center justify-between gap-4"
        >
          {/* Brand Wordmark */}
          <button
            type="button"
            onClick={() => scrollToSection("hero")}
            aria-label="NOIR CAFÉ — Back to top"
            className="text-left group cursor-pointer focus:outline-none flex items-center gap-3"
          >
            <NoirLogo size="sm" />
            <div className="hidden xl:block border-l border-[#c59b63]/25 pl-3">
              <div className="text-[9px] tracking-[0.22em] uppercase text-[#ecbf84]">
                New Cairo Branch
              </div>
              <div className="text-[9px] tracking-[0.2em] uppercase text-[#9b8f81] mt-0.5">
                5th Settlement · Waterway
              </div>
            </div>
          </button>

          {/* Desktop Section Links */}
          <ul className="hidden lg:flex items-center gap-7">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className={`relative py-2 text-[10px] font-semibold tracking-[0.2em] uppercase transition-colors cursor-pointer ${
                      isActive
                        ? "text-[#ecbf84]"
                        : "text-[#d2c4b5]/75 hover:text-[#f9f6f0]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ type: "spring", stiffness: 360, damping: 32 }}
                        className="absolute left-0 right-0 -bottom-0.5 h-[1px] bg-[#c59b63]"
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenTray}
              aria-label={`Open Tasting Tray (${trayCount} items)`}
              className="relative inline-flex items-center gap-2 px-3 py-2 border border-[#c59b63]/30 bg-[#231914]/70 hover:border-[#c59b63] hover:bg-[#c59b63]/10 text-[#f9f6f0] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[#ecbf84]" />
              <span className="hidden sm:inline text-[10px] font-semibold tracking-[0.18em] uppercase">
                Tasting Tray
              </span>
              <span className="min-w-[18px] h-[18px] px-1 inline-flex items-center justify-center text-[10px] font-semibold bg-[#c59b63] text-[#1a120d]">
                {trayCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("reservation")}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-[#c59b63] hover:bg-[#d4af37] text-[#1a120d] text-[10px] font-semibold tracking-[0.2em] uppercase transition-all duration-300 amber-glow cursor-pointer"
            >
              <span>Book A Table</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="lg:hidden p-2.5 border border-[#c59b63]/30 text-[#f9f6f0] hover:border-[#c59b63] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 lg:hidden bg-[#140d08]/98 backdrop-blur-2xl pt-28 px-6 pb-10 flex flex-col justify-between border-b border-[#c59b63]/20"
          >
            <div>
              <div className="label-caps text-[#c59b63] mb-6">
                NOIR CAFÉ Navigation
              </div>
              <ul className="divide-y divide-[#c59b63]/15 border-y border-[#c59b63]/15">
                {NAV_ITEMS.map((item, idx) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * idx, duration: 0.3 }}
                  >
                    <button
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className="w-full py-4 flex items-center justify-between text-left group cursor-pointer"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="text-[11px] tracking-[0.2em] text-[#c59b63]">
                          {item.chapter}
                        </span>
                        <span className="font-editorial text-2xl text-[#f9f6f0] group-hover:text-[#ecbf84] transition-colors">
                          {item.label}
                        </span>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#c59b63]/60 group-hover:text-[#ecbf84]" />
                    </button>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="space-y-4 pt-8">
              <div className="text-xs text-[#d2c4b5]/80 leading-relaxed">
                Waterway Two, 5th Settlement &middot; New Cairo, Egypt
                <br />
                Open Daily &middot; 09:00 — 23:00
              </div>
              <button
                type="button"
                onClick={() => scrollToSection("reservation")}
                className="w-full py-3.5 bg-[#c59b63] hover:bg-[#d4af37] text-[#1a120d] label-caps font-semibold transition-colors cursor-pointer"
              >
                Reserve Your Sensory Flight
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
