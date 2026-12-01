"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Plus, Sparkles, X } from "lucide-react";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategory,
  MenuItem,
} from "@/data/cafeData";
import { prefersReducedMotion, registerGsapPlugins } from "@/lib/gsap";
import ModalPortal from "@/components/ui/ModalPortal";

interface InteractiveMenuProps {
  onAddToTray: (item: MenuItem) => void;
  onReserveOmakase: () => void;
}

export default function InteractiveMenu({
  onAddToTray,
  onReserveOmakase,
}: InteractiveMenuProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedCategory, setSelectedCategory] =
    useState<MenuCategory>("ALL OFFERINGS");
  const [activeItem, setActiveItem] = useState<MenuItem | null>(null);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === "ALL OFFERINGS") return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    const { gsap } = registerGsapPlugins();
    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(".menu-header-stagger, .menu-omakase", { opacity: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        ".menu-header-stagger",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 76%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".menu-omakase",
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".menu-omakase",
            start: "top 86%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleQuickAdd = (item: MenuItem) => {
    onAddToTray(item);
    setJustAddedId(item.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === item.id ? null : curr));
    }, 1500);
  };

  return (
    <section
      id="menu"
      ref={sectionRef}
      className="relative py-24 md:py-32 lg:py-40 bg-[#140d08] border-t border-[#c59b63]/15"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16">
        {/* Chapter Header + Filter Bar */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-8 pb-12 border-b border-[#c59b63]/20">
          <div>
            <span className="menu-header-stagger block label-caps text-[#c59b63] mb-3">
              Chapter 02
            </span>
            <h2 className="menu-header-stagger font-editorial text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.08] text-[#f9f6f0] font-normal">
              Répertoire de <br className="hidden sm:block" />
              <span className="italic text-[#ecbf84]">Saveurs</span>
            </h2>
            <p className="menu-header-stagger text-sm md:text-base font-light text-[#d2c4b5]/80 mt-4 max-w-md">
              Curated single-origin extractions, cold-drip reserves, and artisanal
              patisserie pairings crafted daily in New Cairo.
            </p>
          </div>

          {/* Interactive Category Tabs */}
          <div
            role="tablist"
            aria-label="Menu Categories"
            className="menu-header-stagger flex flex-wrap gap-2"
          >
            {MENU_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative px-4 py-2.5 text-[10px] font-semibold tracking-[0.18em] uppercase border transition-colors cursor-pointer ${isSelected
                    ? "text-[#1a120d] border-[#c59b63]"
                    : "text-[#d2c4b5]/80 border-[#c59b63]/20 bg-[#231914]/60 hover:border-[#c59b63]/55 hover:text-[#f9f6f0]"
                    }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="menu-category-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 bg-[#c59b63] z-0"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Menu Cards Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => {
              const isAdded = justAddedId === item.id;
              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(idx * 0.05, 0.25),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group flex flex-col bg-[#231914] border border-[#c59b63]/20 hover:border-[#c59b63]/65 transition-colors duration-500"
                >
                  {/* Masked Image Container */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#1a120d]">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#231914] via-transparent to-[#140d08]/40 opacity-85" />

                    {/* Price Badge */}
                    <div className="absolute top-3.5 right-3.5 px-2.5 py-1 bg-[#140d08]/85 backdrop-blur-md border border-[#c59b63]/35 text-[11px] font-medium tracking-[0.12em] text-[#ecbf84]">
                      {item.priceFormatted}
                    </div>

                    {/* Category Badge */}
                    <div className="absolute bottom-3 left-4 text-[9px] tracking-[0.2em] uppercase text-[#c59b63] font-semibold">
                      {item.badge}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-editorial text-xl leading-snug text-[#f9f6f0] group-hover:text-[#ecbf84] transition-colors">
                        {item.name}
                      </h3>
                      <p className="mt-2.5 text-xs leading-relaxed text-[#d2c4b5]/80 font-light">
                        {item.description}
                      </p>

                      {/* Tasting Note Chips */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {item.tastingNotes.map((note) => (
                          <span
                            key={note}
                            className="px-2 py-1 text-[9px] tracking-[0.14em] uppercase border border-[#c59b63]/20 bg-[#1a120d]/70 text-[#d2c4b5]"
                          >
                            {note}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Card Footer Actions */}
                    <div className="mt-6 pt-4 border-t border-[#c59b63]/15 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveItem(item)}
                        className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.18em] uppercase text-[#ecbf84] hover:text-[#f9f6f0] transition-colors cursor-pointer"
                      >
                        <span>View Notes</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleQuickAdd(item)}
                        className={`inline-flex items-center gap-1 px-3 py-1.5 text-[10px] font-semibold tracking-[0.16em] uppercase border transition-all duration-300 cursor-pointer ${isAdded
                          ? "bg-[#c59b63] border-[#c59b63] text-[#1a120d]"
                          : "border-[#c59b63]/35 text-[#f9f6f0] hover:border-[#c59b63] hover:bg-[#c59b63]/10"
                          }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3 h-3" />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3 h-3" />
                            <span>Select</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Featured 5-Course Omakase Banner */}
        <div className="menu-omakase mt-12 bg-[#231914] border border-[#c59b63]/30 p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 shrink-0 border border-[#d4af37]/40 bg-[#1a120d] flex items-center justify-center text-[#d4af37]">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-editorial text-xl md:text-2xl text-[#f9f6f0]">
                The 5-Course <span className="italic text-[#ecbf84]">Omakase</span> Tasting
                Experience
              </h3>
              <p className="text-xs md:text-sm text-[#d2c4b5]/80 font-light mt-1">
                A 90-minute guided progression across five rare micro-lots, bespoke cold
                infusions, and patisserie pairings at the copper bar (EGP 1,450 per guest).
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onReserveOmakase}
            className="shrink-0 px-6 py-3.5 bg-[#c59b63] hover:bg-[#d4af37] text-[#1a120d] label-caps font-semibold transition-all duration-300 amber-glow cursor-pointer"
          >
            Reserve Table
          </button>
        </div>
      </div>

      {/* Tasting Dossier Modal */}
      <ModalPortal
        isOpen={Boolean(activeItem)}
        onClose={() => setActiveItem(null)}
        ariaLabel={activeItem ? `${activeItem.name} Tasting Dossier` : "Tasting Dossier"}
      >
        <AnimatePresence>
          {activeItem && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[99999] bg-[#140d08]/90 backdrop-blur-xl flex items-center justify-center p-4 md:p-6"
              onClick={() => setActiveItem(null)}
            >
              <motion.div
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 24, scale: 0.97 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-3xl max-h-[92vh] overflow-y-auto bg-[#1a120d] border border-[#c59b63]/35 grid grid-cols-1 md:grid-cols-12"
              >
                <div className="md:col-span-5 relative min-h-[260px] md:min-h-full bg-[#140d08]">
                  <Image
                    src={activeItem.image}
                    alt={activeItem.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 350px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a120d] via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#1a120d]/40" />
                </div>

                <div className="md:col-span-7 p-6 md:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="label-caps text-[#c59b63]">
                          {activeItem.category}
                        </span>
                        <h3 className="font-editorial text-2xl md:text-3xl text-[#f9f6f0] mt-1.5">
                          {activeItem.name}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveItem(null)}
                        aria-label="Close tasting dossier"
                        className="p-1.5 text-[#d2c4b5] hover:text-[#f9f6f0] cursor-pointer"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <p className="mt-4 text-sm font-light leading-relaxed text-[#e8dfd3]/88">
                      {activeItem.extendedStory}
                    </p>

                    {/* Origin & Calibration Table */}
                    <div className="mt-6 grid grid-cols-2 gap-3 border-y border-[#c59b63]/20 py-4 text-xs">
                      <div>
                        <span className="block text-[9px] tracking-[0.18em] uppercase text-[#9b8f81]">
                          Terroir Origin
                        </span>
                        <span className="text-[#f9f6f0] mt-0.5 block">
                          {activeItem.origin}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[9px] tracking-[0.18em] uppercase text-[#9b8f81]">
                          Roast Profile
                        </span>
                        <span className="text-[#f9f6f0] mt-0.5 block">
                          {activeItem.roastProfile}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[9px] tracking-[0.18em] uppercase text-[#9b8f81]">
                          Method
                        </span>
                        <span className="text-[#f9f6f0] mt-0.5 block">
                          {activeItem.extractionMethod}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[9px] tracking-[0.18em] uppercase text-[#9b8f81]">
                          Cupping Score
                        </span>
                        <span className="text-[#ecbf84] mt-0.5 block font-medium">
                          {activeItem.metrics.score}
                        </span>
                      </div>
                    </div>

                    {/* Calibration Strip */}
                    <div className="mt-4 grid grid-cols-3 gap-2 text-center bg-[#231914] border border-[#c59b63]/15 p-3">
                      <div>
                        <div className="text-[9px] tracking-[0.16em] uppercase text-[#9b8f81]">
                          Dose
                        </div>
                        <div className="text-xs text-[#f9f6f0] mt-0.5">
                          {activeItem.metrics.dose}
                        </div>
                      </div>
                      <div className="border-x border-[#c59b63]/15">
                        <div className="text-[9px] tracking-[0.16em] uppercase text-[#9b8f81]">
                          Yield
                        </div>
                        <div className="text-xs text-[#f9f6f0] mt-0.5">
                          {activeItem.metrics.yield}
                        </div>
                      </div>
                      <div>
                        <div className="text-[9px] tracking-[0.16em] uppercase text-[#9b8f81]">
                          Temp
                        </div>
                        <div className="text-xs text-[#ecbf84] mt-0.5">
                          {activeItem.metrics.temp}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 flex items-center justify-between gap-4">
                    <div>
                      <span className="block text-[9px] tracking-[0.18em] uppercase text-[#9b8f81]">
                        Salon Tariff
                      </span>
                      <span className="font-editorial text-2xl text-[#ecbf84]">
                        {activeItem.priceFormatted}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        handleQuickAdd(activeItem);
                        setActiveItem(null);
                      }}
                      className="px-6 py-3 bg-[#c59b63] hover:bg-[#d4af37] text-[#1a120d] label-caps font-semibold transition-colors cursor-pointer"
                    >
                      Add To Tasting Tray
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </ModalPortal>
    </section>
  );
}
