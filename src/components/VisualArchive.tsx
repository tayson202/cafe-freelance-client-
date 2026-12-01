"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import { ARCHIVE_PLATES, ArchivePlate } from "@/data/cafeData";
import { animateClipReveal, prefersReducedMotion, registerGsapPlugins } from "@/lib/gsap";
import ModalPortal from "@/components/ui/ModalPortal";

export default function VisualArchive() {
  const sectionRef = useRef<HTMLElement>(null);
  const plateRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    const { gsap } = registerGsapPlugins();
    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(".archive-stagger", { opacity: 1, y: 0 });
        plateRefs.current.forEach((el) => {
          if (el) gsap.set(el, { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, scale: 1 });
        });
        return;
      }

      gsap.fromTo(
        ".archive-stagger",
        { y: 24, opacity: 0 },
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

      plateRefs.current.forEach((el, idx) => {
        if (!el) return;
        animateClipReveal(el, {
          trigger: el,
          start: "top 86%",
          duration: 1.15,
          delay: (idx % 3) * 0.08,
          direction: idx % 2 === 0 ? "up" : "left",
        });
      });

      // Subtle differential parallax on tall botanical plate
      if (plateRefs.current[1]) {
        gsap.to(plateRefs.current[1], {
          y: -22,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const selectedPlate: ArchivePlate | null =
    selectedIndex !== null ? ARCHIVE_PLATES[selectedIndex] : null;

  const goPrev = () => {
    if (selectedIndex === null) return;
    setSelectedIndex(
      (selectedIndex - 1 + ARCHIVE_PLATES.length) % ARCHIVE_PLATES.length
    );
  };

  const goNext = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % ARCHIVE_PLATES.length);
  };

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        setSelectedIndex(
          (selectedIndex - 1 + ARCHIVE_PLATES.length) % ARCHIVE_PLATES.length
        );
      } else if (event.key === "ArrowRight") {
        setSelectedIndex((selectedIndex + 1) % ARCHIVE_PLATES.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex]);

  return (
    <section
      id="archive"
      ref={sectionRef}
      className="relative py-24 md:py-32 lg:py-40 bg-[#1a120d] border-t border-[#c59b63]/15"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16">
        {/* Chapter Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#c59b63]/20">
          <div>
            <span className="archive-stagger block label-caps text-[#c59b63] mb-3">
              Chapter 05
            </span>
            <h2 className="archive-stagger font-editorial text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.08] text-[#f9f6f0] font-normal">
              Visual Archive
            </h2>
          </div>
          <div className="archive-stagger label-caps text-[#9b8f81]">
            Curated Monograph Editions
          </div>
        </div>

        {/* Row 1: Asymmetric Large Spread (7 cols + 5 cols) */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {[ARCHIVE_PLATES[0], ARCHIVE_PLATES[1]].map((plate, idx) => (
            <button
              key={plate.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`${
                idx === 0 ? "lg:col-span-7" : "lg:col-span-5"
              } group relative text-left overflow-hidden border border-[#c59b63]/20 hover:border-[#c59b63]/60 bg-[#231914] transition-colors cursor-pointer`}
            >
              <div
                ref={(el) => {
                  plateRefs.current[idx] = el;
                }}
                className={`relative w-full overflow-hidden ${
                  idx === 0 ? "aspect-[16/11] lg:h-[480px]" : "aspect-[4/5] lg:h-[480px]"
                }`}
              >
                <Image
                  src={plate.image}
                  alt={plate.title}
                  fill
                  sizes={idx === 0 ? "(max-width: 1024px) 100vw, 58vw" : "(max-width: 1024px) 100vw, 42vw"}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#140d08]/92 via-[#140d08]/20 to-transparent" />

                <div className="absolute top-4 right-4 w-9 h-9 border border-[#c59b63]/40 bg-[#140d08]/70 backdrop-blur-md flex items-center justify-center text-[#ecbf84] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Expand className="w-3.5 h-3.5" />
                </div>

                <div className="absolute bottom-0 inset-x-0 p-6 md:p-8">
                  <span className="block label-caps text-[#ecbf84] mb-1.5">
                    {plate.plateNumber}
                  </span>
                  <h3 className="font-editorial text-xl md:text-2xl text-[#f9f6f0]">
                    {plate.title}
                  </h3>
                  <p className="text-xs text-[#d2c4b5]/80 mt-1 max-w-md">
                    {plate.caption}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Row 2: Three Editorial Study Plates */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {ARCHIVE_PLATES.slice(2).map((plate, offset) => {
            const idx = offset + 2;
            return (
              <button
                key={plate.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className="group relative text-left overflow-hidden border border-[#c59b63]/20 hover:border-[#c59b63]/60 bg-[#231914] transition-colors cursor-pointer"
              >
                <div
                  ref={(el) => {
                    plateRefs.current[idx] = el;
                  }}
                  className="relative aspect-[4/3] w-full overflow-hidden"
                >
                  <Image
                    src={plate.image}
                    alt={plate.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#140d08]/92 via-[#140d08]/15 to-transparent" />

                  <div className="absolute top-3.5 right-3.5 w-8 h-8 border border-[#c59b63]/40 bg-[#140d08]/70 backdrop-blur-md flex items-center justify-center text-[#ecbf84] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Expand className="w-3.5 h-3.5" />
                  </div>

                  <div className="absolute bottom-0 inset-x-0 p-5">
                    <span className="block label-caps text-[#ecbf84] mb-1">
                      {plate.plateNumber}
                    </span>
                    <h3 className="font-editorial text-lg text-[#f9f6f0]">
                      {plate.title}
                    </h3>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Monograph Lightbox Modal (Portal + Privacy-Protected Artwork) */}
      <ModalPortal
        isOpen={Boolean(selectedPlate)}
        onClose={() => setSelectedIndex(null)}
        ariaLabel={selectedPlate ? `${selectedPlate.plateNumber} — ${selectedPlate.title}` : "Monograph Lightbox"}
      >
        <AnimatePresence>
          {selectedPlate && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[99999] bg-[#140d08]/94 backdrop-blur-xl flex items-center justify-center p-4 md:p-8"
              onClick={() => setSelectedIndex(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-4xl bg-[#1a120d] border border-[#c59b63]/35 overflow-hidden"
              >
                <div className="flex items-center justify-between px-6 py-4 border-b border-[#c59b63]/20">
                  <span className="label-caps text-[#ecbf84]">
                    {selectedPlate.plateNumber} &bull; {selectedPlate.subtitle}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(null)}
                    aria-label="Close monograph lightbox"
                    className="p-1.5 text-[#d2c4b5] hover:text-[#f9f6f0] cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div
                  className="relative aspect-[16/10] bg-[#140d08] select-none"
                  onContextMenu={(e) => e.preventDefault()}
                >
                  <Image
                    src={selectedPlate.image}
                    alt={selectedPlate.title}
                    fill
                    draggable={false}
                    sizes="(max-width: 1024px) 100vw, 900px"
                    className="object-contain pointer-events-none select-none"
                  />
                </div>

                <div className="p-6 bg-[#231914] border-t border-[#c59b63]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-editorial text-2xl text-[#f9f6f0]">
                      {selectedPlate.title}
                    </h3>
                    <p className="text-xs text-[#d2c4b5]/80 mt-1">
                      {selectedPlate.caption}
                    </p>
                    <div className="text-[10px] tracking-[0.18em] uppercase text-[#c59b63] mt-2">
                      {selectedPlate.lens} &bull; {selectedPlate.year}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous plate"
                      className="p-3 border border-[#c59b63]/35 hover:border-[#ecbf84] text-[#f9f6f0] cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next plate"
                      className="p-3 border border-[#c59b63]/35 hover:border-[#ecbf84] text-[#f9f6f0] cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" />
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
