"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { animateClipReveal, prefersReducedMotion, registerGsapPlugins } from "@/lib/gsap";

const PROVENANCE_TAGS = [
  "HIGHLAND LOT #409 — 2,200M",
  "VOLCANIC SOIL — ETHIOPIA",
  "MICRO-BARREL ROASTED",
];

const METRICS = [
  { value: 2200, suffix: "M", label: "Above Sea Level", detail: "Heirloom Arabica Terroir" },
  { value: 340, suffix: "", label: "Harvested Micro-Lots", detail: "Annual Single-Estate" },
  { value: 100, suffix: "%", label: "Traceable Origin", detail: "Direct Farmer Partnership" },
];

export default function OriginPhilosophy() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const metricRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const { gsap } = registerGsapPlugins();
    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(".story-stagger", { opacity: 1, y: 0 });
        METRICS.forEach((m, i) => {
          const node = metricRefs.current[i];
          if (node) node.textContent = `${m.value.toLocaleString()}${m.suffix}`;
        });
        return;
      }

      // Portrait vertical clip-path curtain + scale reveal
      animateClipReveal(portraitWrapRef.current, {
        trigger: sectionRef.current,
        start: "top 75%",
        duration: 1.35,
        direction: "up",
      });

      // Subtle parallax on floating provenance seal badge
      gsap.fromTo(
        badgeRef.current,
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: portraitWrapRef.current,
            start: "top 60%",
            once: true,
          },
        }
      );

      gsap.to(badgeRef.current, {
        y: -26,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      // Staggered editorial copy reveal
      gsap.fromTo(
        ".story-stagger",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 74%",
            once: true,
          },
        }
      );

      // Metric counter animation
      METRICS.forEach((metric, index) => {
        const el = metricRefs.current[index];
        if (!el) return;
        const counter = { val: 0 };
        gsap.to(counter, {
          val: metric.value,
          duration: 1.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(counter.val).toLocaleString()}${metric.suffix}`;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative py-24 md:py-32 lg:py-40 bg-[#1a120d] border-t border-[#c59b63]/15"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16">
        {/* Chapter Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-12 border-b border-[#c59b63]/20">
          <div className="lg:col-span-6">
            <span className="story-stagger block label-caps text-[#c59b63] mb-3">
              Chapter 01
            </span>
            <h2 className="story-stagger font-editorial text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.1] text-[#f9f6f0] font-normal">
              Origin &amp; Philosophy
            </h2>
          </div>
          <div className="lg:col-span-6 lg:text-right">
            <p className="story-stagger font-editorial italic text-xl md:text-2xl lg:text-[1.7rem] leading-snug text-[#ecbf84]/95">
              &ldquo;We do not merely extract beans; we coax out geological centuries.&rdquo;
            </p>
          </div>
        </div>

        {/* 12-Column Asymmetrical Editorial Spread */}
        <div className="mt-14 lg:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Portrait with Clip-Path Reveal & Overlapping Provenance Card */}
          <div className="lg:col-span-5 relative">
            <div
              ref={portraitWrapRef}
              className="relative aspect-[4/5] w-full overflow-hidden border border-[#c59b63]/20 bg-[#231914] will-change-transform"
            >
              <Image
                src="/images/roaster-portrait.jpg"
                alt="Master roaster holding freshly roasted single-origin coffee beans"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#140d08]/75 via-transparent to-transparent" />
            </div>

            {/* Overlapping Brass-Hairline Provenance Tag */}
            <div
              ref={badgeRef}
              className="relative sm:absolute sm:-bottom-8 sm:right-6 lg:-right-8 mt-4 sm:mt-0 sm:max-w-[310px] bg-[#231914]/95 backdrop-blur-md border border-[#c59b63]/35 p-5 will-change-transform"
            >
              <div className="flex items-center gap-2 text-[#ecbf84] label-caps mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ecbf84]" />
                Ethiopian Guji Reserve
              </div>
              <p className="text-xs leading-relaxed text-[#e8dfd3]/85">
                Lot #409 &bull; High-altitude 2,200m heirloom beans naturally sun-dried on
                raised bamboo beds for twenty-four days.
              </p>
            </div>
          </div>

          {/* Right: Editorial Narrative, Provenance Badges & Metrics */}
          <div className="lg:col-span-7 lg:pl-6 pt-4 lg:pt-0">
            <h3 className="story-stagger font-editorial text-3xl md:text-4xl leading-[1.2] text-[#f9f6f0]">
              Crafted at the Intersection of{" "}
              <span className="italic text-[#ecbf84]">Botanical Artistry</span> and
              Parisian Architecture.
            </h3>

            <div className="story-stagger mt-7 space-y-5 text-base font-light leading-[1.85] text-[#e8dfd3]/88">
              <p className="drop-cap">
                Born inside a seventeenth-century limestone courtyard in Le Marais, Atelier
                Noir &amp; Crème reimagines the traditional café as a contemplative temple
                of sensory refinement. In an era of automated speed, we preserve unhurried
                ritual.
              </p>
              <p>
                Each micro-lot beans its journey through volcanic soil, mist-shrouded
                mountain valleys, and direct harvest partnerships. Roasted daily in our
                cast-iron drum to bespoke curves—we balance bright floral acoustics with
                velvety cacao weight.
              </p>
            </div>

            {/* Provenance Chips */}
            <div className="story-stagger mt-8 flex flex-wrap gap-2.5">
              {PROVENANCE_TAGS.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-2 px-3.5 py-2 border border-[#c59b63]/25 bg-[#231914] text-[10px] tracking-[0.16em] uppercase text-[#d2c4b5]"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c59b63]" />
                  {tag}
                </span>
              ))}
            </div>

            {/* 3-Column Metrics Strip */}
            <div className="story-stagger mt-12 pt-8 border-t border-[#c59b63]/20 grid grid-cols-1 sm:grid-cols-3 gap-8">
              {METRICS.map((metric, idx) => (
                <div key={metric.label}>
                  <span
                    ref={(el) => {
                      metricRefs.current[idx] = el;
                    }}
                    className="block font-editorial text-3xl md:text-4xl text-[#ecbf84]"
                  >
                    {metric.value.toLocaleString()}
                    {metric.suffix}
                  </span>
                  <span className="block label-caps text-[#f9f6f0] mt-2">
                    {metric.label}
                  </span>
                  <span className="block text-xs text-[#9b8f81] mt-1">
                    {metric.detail}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
