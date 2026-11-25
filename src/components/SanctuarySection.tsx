"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { BookOpen, Flame, Sparkles, Sun, Moon } from "lucide-react";
import { SANCTUARY_PILLARS } from "@/data/cafeData";
import { prefersReducedMotion, registerGsapPlugins } from "@/lib/gsap";

const ICON_MAP = {
  BookOpen,
  Flame,
  Sparkles,
};

export default function SanctuarySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [nocturneMode, setNocturneMode] = useState(true);

  useEffect(() => {
    const { gsap } = registerGsapPlugins();
    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(".space-stagger, .space-pillar", { opacity: 1, y: 0 });
        gsap.set(frameRef.current, { clipPath: "inset(0% 0% 0% 0%)" });
        return;
      }

      gsap.fromTo(
        ".space-stagger",
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );

      // Scrubbed architectural frame clip-path expansion
      gsap.fromTo(
        frameRef.current,
        { clipPath: "inset(8% 5% 8% 5%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          ease: "none",
          scrollTrigger: {
            trigger: frameRef.current,
            start: "top 85%",
            end: "top 30%",
            scrub: true,
          },
        }
      );

      // Subtle vertical parallax on wide architectural interior image
      gsap.fromTo(
        imageRef.current,
        { scale: 1.12, yPercent: -5 },
        {
          scale: 1.03,
          yPercent: 5,
          ease: "none",
          scrollTrigger: {
            trigger: frameRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        ".space-pillar",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".space-pillars-grid",
            start: "top 82%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="space"
      ref={sectionRef}
      className="relative py-24 md:py-32 lg:py-40 bg-[#1a120d] border-t border-[#c59b63]/15"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16">
        {/* Chapter Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#c59b63]/20">
          <div>
            <span className="space-stagger block label-caps text-[#c59b63] mb-3">
              Chapter 03
            </span>
            <h2 className="space-stagger font-editorial text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.08] text-[#f9f6f0] font-normal">
              The Sanctuary
            </h2>
          </div>
          <div className="space-stagger label-caps text-[#9b8f81]">
            Aesthetic &bull; Acoustics &bull; Atmosphere
          </div>
        </div>

        {/* Full-Width Parallax Architectural Showcase */}
        <div
          ref={frameRef}
          className="mt-12 relative aspect-[16/10] md:aspect-[21/10] w-full overflow-hidden border border-[#c59b63]/25 bg-[#140d08]"
        >
          <Image
            ref={imageRef}
            src="/images/sanctuary-interior.jpg"
            alt="Interior architecture of Atelier Noir & Crème featuring charred timber, travertine tables, and copper extraction bar"
            fill
            sizes="100vw"
            className={`object-cover will-change-transform transition-all duration-1000 ${
              nocturneMode ? "brightness-90 contrast-105" : "brightness-110 contrast-95"
            }`}
          />

          {/* Dynamic Lighting Tint Overlay */}
          <div
            className={`absolute inset-0 transition-opacity duration-700 pointer-events-none ${
              nocturneMode
                ? "bg-gradient-to-t from-[#140d08] via-[#140d08]/35 to-[#140d08]/20 opacity-95"
                : "bg-gradient-to-t from-[#1a120d]/90 via-transparent to-transparent opacity-80"
            }`}
          />

          {/* Bottom Content Overlay */}
          <div className="absolute inset-x-0 bottom-0 p-6 md:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-xl">
              <div className="label-caps text-[#ecbf84] mb-2">
                Architectural Philosophy
              </div>
              <h3 className="font-editorial text-2xl sm:text-3xl md:text-4xl text-[#f9f6f0] leading-tight">
                Brutalist Warmth &amp;{" "}
                <span className="italic text-[#ecbf84]">Wabi-Sabi</span> Quietude
              </h3>
              <p className="mt-3 text-xs sm:text-sm font-light leading-relaxed text-[#e8dfd3]/85">
                Designed with charred cedar timber, hand-honed travertine monoliths, and
                recessed copper illumination to foster unhurried contemplation.
              </p>
            </div>

            {/* Interactive Salon Lighting / Atmosphere Toggle */}
            <div className="w-full lg:w-auto lg:min-w-[310px] bg-[#1a120d]/85 backdrop-blur-xl border border-[#c59b63]/35 p-4 flex items-center justify-between gap-4">
              <div>
                <div className="text-[9px] tracking-[0.2em] uppercase text-[#c59b63]">
                  Salon Ambiance
                </div>
                <div className="font-editorial text-base text-[#f9f6f0] mt-0.5">
                  {nocturneMode ? "Nocturne Candlelight · 2200K" : "Matinée Courtyard · 3400K"}
                </div>
                <div className="text-[11px] text-[#9b8f81] mt-0.5">
                  {nocturneMode
                    ? "Acoustic Vinyl · 42 dB Quietude"
                    : "Filtered Natural Light · Open Bar"}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setNocturneMode((prev) => !prev)}
                aria-label="Toggle salon lighting ambiance"
                className="shrink-0 w-10 h-10 border border-[#c59b63]/40 bg-[#231914] hover:border-[#ecbf84] hover:bg-[#c59b63]/15 flex items-center justify-center text-[#ecbf84] transition-colors cursor-pointer"
              >
                {nocturneMode ? (
                  <Moon className="w-4 h-4" />
                ) : (
                  <Sun className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* 3-Column Sanctuary Pillars */}
        <div className="space-pillars-grid mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {SANCTUARY_PILLARS.map((pillar) => {
            const Icon = ICON_MAP[pillar.iconName];
            return (
              <div
                key={pillar.id}
                className="space-pillar group bg-[#231914] border border-[#c59b63]/20 hover:border-[#c59b63]/55 p-7 transition-colors duration-300"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-10 h-10 border border-[#c59b63]/30 bg-[#1a120d] flex items-center justify-center text-[#ecbf84] group-hover:bg-[#c59b63] group-hover:text-[#1a120d] transition-colors duration-300">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[9px] tracking-[0.2em] uppercase text-[#9b8f81]">
                    {pillar.subtitle}
                  </span>
                </div>
                <h3 className="font-editorial text-xl text-[#f9f6f0] group-hover:text-[#ecbf84] transition-colors">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-[#d2c4b5]/80 font-light">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
