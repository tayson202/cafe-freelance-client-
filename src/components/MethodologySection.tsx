"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { METHODOLOGY_STEPS } from "@/data/cafeData";
import { prefersReducedMotion, registerGsapPlugins } from "@/lib/gsap";

export default function MethodologySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinContainerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(2); // Default Phase 03 Spiral Bloom for rich initial visual
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const { gsap } = registerGsapPlugins();
    const reduced = prefersReducedMotion();

    if (reduced) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      // Pinned scroll-synchronized progression on desktop viewports
      mm.add("(min-width: 1024px)", () => {
        gsap.to(
          {},
          {
            scrollTrigger: {
              trigger: pinContainerRef.current,
              start: "top 12%",
              end: "+=1400",
              pin: true,
              scrub: 0.4,
              anticipatePin: 1,
              onUpdate: (self) => {
                setScrollProgress(self.progress);
                const nextIndex = Math.min(
                  METHODOLOGY_STEPS.length - 1,
                  Math.floor(self.progress * METHODOLOGY_STEPS.length)
                );
                setActiveIndex(nextIndex);
              },
            },
          }
        );
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  const currentStep = METHODOLOGY_STEPS[activeIndex];

  return (
    <section
      id="craft"
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-[#140d08] border-t border-[#c59b63]/15"
    >
      <div
        ref={pinContainerRef}
        className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16"
      >
        {/* Chapter Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#c59b63]/20">
          <div>
            <span className="block label-caps text-[#c59b63] mb-3">Chapter 04</span>
            <h2 className="font-editorial text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.08] text-[#f9f6f0] font-normal">
              The Methodology
            </h2>
          </div>

          <div className="max-w-md lg:text-right">
            <p className="text-sm font-light text-[#d2c4b5]/80">
              Four rigorous phases separating the mundane from the transcendent. Scroll
              or select a phase to inspect live extraction telemetry.
            </p>
            {/* Subtle Desktop Scroll Progress Bar */}
            <div className="hidden lg:block mt-3 h-[2px] w-full bg-[#2d211a] overflow-hidden">
              <div
                className="h-full bg-[#c59b63] transition-[width] duration-150"
                style={{ width: `${Math.max(12, scrollProgress * 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Interactive Split Layout: 4 Phase Steps + Live Extraction Monitor */}
        <div className="mt-10 lg:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: 4 Interactive Phase Rows */}
          <div className="lg:col-span-6 divide-y divide-[#c59b63]/15 border-y border-[#c59b63]/15">
            {METHODOLOGY_STEPS.map((step, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left py-6 px-4 md:px-6 transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "bg-[#231914] border-l-2 border-l-[#c59b63]"
                      : "hover:bg-[#1a120d]/80 border-l-2 border-l-transparent"
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-editorial text-lg transition-colors ${
                          isActive ? "text-[#ecbf84]" : "text-[#9b8f81]"
                        }`}
                      >
                        {step.number}
                      </span>
                      <h3
                        className={`font-editorial text-xl md:text-2xl transition-colors ${
                          isActive ? "text-[#f9f6f0]" : "text-[#d2c4b5]/75"
                        }`}
                      >
                        {step.title}
                      </h3>
                    </div>
                    <span className="text-[10px] tracking-[0.18em] uppercase text-[#c59b63] shrink-0">
                      {step.temp}
                    </span>
                  </div>

                  <p className="mt-2 pl-9 text-xs text-[#9b8f81] uppercase tracking-[0.14em]">
                    {step.summary}
                  </p>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="mt-3 pl-9 text-sm font-light leading-relaxed text-[#e8dfd3]/85">
                          {step.detail}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>

          {/* Right: Extraction Telemetry Monitor Frame */}
          <div className="lg:col-span-6 bg-[#1a120d] border border-[#c59b63]/30 p-5 md:p-7">
            {/* Top Telemetry Header */}
            <div className="flex items-center justify-between pb-4 border-b border-[#c59b63]/20">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#ecbf84] animate-pulse" />
                <span className="label-caps text-[#ecbf84]">
                  {currentStep.phaseTag}
                </span>
              </div>
              <span className="text-[10px] tracking-[0.18em] uppercase text-[#9b8f81]">
                TDS Target: {currentStep.tds}
              </span>
            </div>

            {/* Visual Frame */}
            <div className="relative mt-5 aspect-[16/10] w-full overflow-hidden border border-[#c59b63]/20 bg-[#140d08]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep.number}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={currentStep.image}
                    alt={currentStep.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#140d08]/90 via-transparent to-transparent" />
                </motion.div>
              </AnimatePresence>

              {/* Animated SVG Extraction Curve Overlay */}
              <div className="absolute inset-x-4 bottom-3 pointer-events-none">
                <div className="flex items-center justify-between text-[9px] tracking-[0.18em] uppercase text-[#d2c4b5]/80 mb-1">
                  <span>Thermal Solubility Profile</span>
                  <span className="text-[#ecbf84]">{currentStep.yieldPct}</span>
                </div>
                <svg
                  viewBox="0 0 320 90"
                  className="w-full h-12 overflow-visible"
                  aria-hidden="true"
                >
                  <line
                    x1="0"
                    y1="85"
                    x2="320"
                    y2="85"
                    stroke="rgba(197,155,99,0.22)"
                    strokeWidth="1"
                  />
                  <motion.path
                    key={currentStep.number}
                    d={currentStep.curvePoints}
                    fill="none"
                    stroke="#ecbf84"
                    strokeWidth="2"
                    initial={{ pathLength: 0, opacity: 0.4 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                  />
                </svg>
              </div>
            </div>

            {/* 3-Column Live Metrics */}
            <div className="mt-5 grid grid-cols-3 border border-[#c59b63]/20 bg-[#231914]">
              <div className="p-4">
                <div className="font-editorial text-2xl md:text-3xl text-[#f9f6f0]">
                  {currentStep.temp}
                </div>
                <div className="text-[9px] tracking-[0.18em] uppercase text-[#9b8f81] mt-1">
                  Thermal Equilibrium
                </div>
              </div>
              <div className="p-4 border-x border-[#c59b63]/20">
                <div className="font-editorial text-2xl md:text-3xl text-[#ecbf84]">
                  {currentStep.ratio}
                </div>
                <div className="text-[9px] tracking-[0.18em] uppercase text-[#9b8f81] mt-1">
                  Calibration Spec
                </div>
              </div>
              <div className="p-4">
                <div className="font-editorial text-2xl md:text-3xl text-[#f9f6f0]">
                  {currentStep.duration}
                </div>
                <div className="text-[9px] tracking-[0.18em] uppercase text-[#9b8f81] mt-1">
                  Phase Cadence
                </div>
              </div>
            </div>

            {/* Roaster Quote Footer */}
            <div className="mt-4 pt-4 border-t border-[#c59b63]/15 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-editorial italic text-[#e8dfd3]/85">
                &ldquo;{currentStep.quote}&rdquo;
              </span>
              <span className="label-caps text-[#c59b63]">Atelier Calibration Lab</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
