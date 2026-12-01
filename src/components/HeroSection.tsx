"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Play, X, Sparkles, Volume2 } from "lucide-react";
import { registerGsapPlugins, prefersReducedMotion } from "@/lib/gsap";
import ModalPortal from "@/components/ui/ModalPortal";

const FILM_CHAPTERS = [
  {
    code: "REEL 01",
    title: "05:30 — First Roast Ignition",
    caption:
      "Green Guji heirloom cherries enter the cast-iron drum at 198°C, coaxing out jasmine and bergamot volatiles.",
    image: "/images/roaster-portrait.jpg",
  },
  {
    code: "REEL 02",
    title: "09:15 — Spiral Bloom Alchemy",
    caption:
      "Mineralized water meets freshly milled coffee in concentric pours, unfolding twenty-four days of post-harvest rest.",
    image: "/images/craft-bloom.jpg",
  },
  {
    code: "REEL 03",
    title: "19:45 — Nocturne Extraction",
    caption:
      "Candlelit silence settles across the copper extraction bar as evening tasting flights begin.",
    image: "/images/hero-espresso.jpg",
  },
];

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgWrapRef = useRef<HTMLDivElement>(null);
  const bgImageRef = useRef<HTMLImageElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const floatCardRef = useRef<HTMLDivElement>(null);
  const scrollLineRef = useRef<HTMLDivElement>(null);

  const [filmOpen, setFilmOpen] = useState(false);
  const [activeReel, setActiveReel] = useState(0);

  useEffect(() => {
    const { gsap } = registerGsapPlugins();
    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(".hero-word, .hero-fade", { opacity: 1, y: 0, clearProps: "all" });
        return;
      }

      // Entrance choreography
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        bgImageRef.current,
        { scale: 1.16, opacity: 0.45 },
        { scale: 1.04, opacity: 1, duration: 2.0, ease: "power2.out" },
        0
      )
        .fromTo(
          ".hero-eyebrow",
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.85 },
          0.2
        )
        .fromTo(
          ".hero-word",
          { yPercent: 115, opacity: 0, rotateX: -18 },
          {
            yPercent: 0,
            opacity: 1,
            rotateX: 0,
            duration: 1.05,
            stagger: 0.08,
            ease: "power4.out",
          },
          0.35
        )
        .fromTo(
          ".hero-fade",
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.9, stagger: 0.12 },
          0.75
        )
        .fromTo(
          floatCardRef.current,
          { opacity: 0, x: 30, y: 16 },
          { opacity: 1, x: 0, y: 0, duration: 1.0 },
          0.95
        );

      // Subtle continuous breathing zoom on hero backdrop
      gsap.to(bgImageRef.current, {
        scale: 1.09,
        duration: 14,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Scroll-driven cinematic transition out of Hero into Chapter 01
      gsap.to(bgWrapRef.current, {
        yPercent: 18,
        scale: 1.08,
        opacity: 0.35,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(contentRef.current, {
        y: -70,
        opacity: 0.15,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(floatCardRef.current, {
        y: -110,
        rotation: -1.5,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Scroll prompt pulse
      gsap.to(scrollLineRef.current, {
        scaleY: 1.35,
        opacity: 1,
        duration: 1.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        transformOrigin: "top center",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Auto-advance film reels when film preview modal is open
  useEffect(() => {
    if (!filmOpen) return;
    const timer = window.setInterval(() => {
      setActiveReel((prev) => (prev + 1) % FILM_CHAPTERS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [filmOpen]);

  const scrollToMenu = () => {
    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
  };

  const headlineLine1 = ["MORE", "THAN", "COFFEE."];
  const headlineLine2 = ["IT'S", "AN", "EXPERIENCE."];

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden flex flex-col justify-between bg-[#140d08] pt-32 pb-10 md:pt-40 md:pb-14"
    >
      {/* Background Cinematic Photograph + Atmospheric Vignettes */}
      <div
        ref={bgWrapRef}
        className="absolute inset-0 z-0 will-change-transform pointer-events-none"
      >
        <Image
          ref={bgImageRef}
          src="/images/hero-espresso.jpg"
          alt="Freshly pulled single-origin espresso with golden crema beside burnished brass portafilter"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center will-change-transform"
        />
        {/* Layered Chiaroscuro Gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#140d08]/95 via-[#1a120d]/72 to-[#140d08]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a120d] via-transparent to-[#140d08]/80" />
        {/* Warm Amber Ambient Radial Glow */}
        <div
          className="absolute -left-24 top-1/3 w-[520px] h-[520px] rounded-full opacity-25 blur-3xl"
          style={{
            background: "radial-gradient(circle, rgba(197,155,99,0.45) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Main Hero Content */}
      <div
        ref={contentRef}
        className="relative z-10 max-w-[1440px] w-full mx-auto px-5 md:px-10 lg:px-16 my-auto"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            {/* Eyebrow */}
            <div className="hero-eyebrow inline-flex items-center gap-3 mb-6">
              <span className="w-8 h-[1px] bg-[#c59b63]" />
              <span className="label-caps text-[#ecbf84]">
                New Cairo Flagship &bull; Millésime 2026
              </span>
            </div>

            {/* Split-Word Editorial Headline */}
            <h1 className="font-editorial text-[2.75rem] leading-[1.06] sm:text-6xl md:text-7xl lg:text-[5.1rem] lg:leading-[1.04] tracking-[-0.02em] text-[#f9f6f0] font-normal">
              <span className="block overflow-hidden pb-1">
                {headlineLine1.map((word, idx) => (
                  <span
                    key={idx}
                    className="hero-word inline-block mr-[0.28em] will-change-transform"
                  >
                    {word}
                  </span>
                ))}
              </span>
              <span className="block overflow-hidden pt-1 italic text-[#ecbf84]">
                {headlineLine2.map((word, idx) => (
                  <span
                    key={idx}
                    className="hero-word inline-block mr-[0.28em] will-change-transform"
                  >
                    {word}
                  </span>
                ))}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="hero-fade mt-7 max-w-xl text-base md:text-lg font-light leading-relaxed text-[#e8dfd3]/90">
              An avant-garde sanctuary of single-origin terroirs, slow-drip alchemy,
              and architectural serenity. Every extraction is a crafted sensory ceremony
              honoring the bean&apos;s volcanic origin.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="hero-fade mt-10 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={scrollToMenu}
                className="group inline-flex items-center gap-4 px-7 py-4 bg-[#c59b63] hover:bg-[#d4af37] text-[#1a120d] label-caps font-semibold transition-all duration-300 amber-glow cursor-pointer"
              >
                <span>Explore The Experience</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveReel(0);
                  setFilmOpen(true);
                }}
                className="group inline-flex items-center gap-3.5 text-left cursor-pointer focus:outline-none"
              >
                <span className="w-12 h-12 rounded-full border border-[#c59b63]/50 bg-[#231914]/75 backdrop-blur-md flex items-center justify-center group-hover:border-[#ecbf84] group-hover:bg-[#c59b63]/15 transition-all duration-300">
                  <Play className="w-4 h-4 text-[#ecbf84] fill-[#ecbf84]/20 ml-0.5" />
                </span>
                <span>
                  <span className="block label-caps text-[#f9f6f0] group-hover:text-[#ecbf84] transition-colors">
                    Watch The Film
                  </span>
                  <span className="block text-xs text-[#9b8f81] mt-0.5">
                    3-Reel Sensory Ritual (01:45)
                  </span>
                </span>
              </button>
            </div>
          </div>

          {/* Floating Visual Tasting Card (Parallax Element) */}
          <div className="lg:col-span-4 hidden md:flex justify-end">
            <div
              ref={floatCardRef}
              className="w-full max-w-[300px] bg-[#231914]/80 backdrop-blur-xl border border-[#c59b63]/25 p-5 will-change-transform"
            >
              <div className="flex items-center justify-between pb-3 border-b border-[#c59b63]/20">
                <span className="label-caps text-[#ecbf84]">Now Pouring</span>
                <span className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.15em] uppercase text-[#d2c4b5]">
                  <Sparkles className="w-3 h-3 text-[#d4af37]" />
                  Lot #409
                </span>
              </div>
              <div className="mt-4">
                <div className="font-editorial text-xl text-[#f9f6f0]">
                  Guji Highland <span className="italic text-[#ecbf84]">Geisha</span>
                </div>
                <p className="text-xs text-[#d2c4b5]/80 mt-1.5 leading-relaxed">
                  Washed heirloom varietal · 2,200m altitude · Jasmine, white peach &amp;
                  bergamot finish.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#c59b63]/15 grid grid-cols-3 gap-2 text-center">
                <div>
                  <div className="text-[9px] tracking-[0.18em] uppercase text-[#9b8f81]">
                    Temp
                  </div>
                  <div className="text-xs font-medium text-[#f9f6f0] mt-0.5">93.0°C</div>
                </div>
                <div className="border-x border-[#c59b63]/15">
                  <div className="text-[9px] tracking-[0.18em] uppercase text-[#9b8f81]">
                    Ratio
                  </div>
                  <div className="text-xs font-medium text-[#f9f6f0] mt-0.5">1:16.5</div>
                </div>
                <div>
                  <div className="text-[9px] tracking-[0.18em] uppercase text-[#9b8f81]">
                    Score
                  </div>
                  <div className="text-xs font-medium text-[#ecbf84] mt-0.5">97.2</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Hero Telemetry & Scroll Prompt */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 md:px-10 lg:px-16 pt-10">
        <div className="border-t border-[#c59b63]/20 pt-5 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() =>
              document.getElementById("story")?.scrollIntoView({ behavior: "smooth" })
            }
            className="inline-flex items-center gap-3 text-[#d2c4b5]/80 hover:text-[#ecbf84] transition-colors cursor-pointer"
          >
            <div className="w-[1px] h-5 bg-[#c59b63]" ref={scrollLineRef} />
            <span className="label-caps">Scroll To Inhale</span>
          </button>

          <div className="flex items-center gap-6 text-[10px] tracking-[0.2em] uppercase text-[#9b8f81]">
            <span>30°01&apos;N &bull; 31°29&apos;E</span>
            <span className="hidden sm:inline text-[#c59b63]/50">|</span>
            <span className="hidden sm:inline text-[#d2c4b5]">New Cairo Flagship</span>
          </div>
        </div>
      </div>

      {/* Interactive NOIR CAFÉ Sensory Film Preview Modal */}
      <ModalPortal
        isOpen={filmOpen}
        onClose={() => setFilmOpen(false)}
        ariaLabel="NOIR CAFÉ Sensory Film Storyboard"
      >
        <AnimatePresence>
          {filmOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[99999] bg-[#140d08]/92 backdrop-blur-xl flex items-center justify-center p-4 md:p-8"
              onClick={() => setFilmOpen(false)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 16 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-4xl bg-[#1a120d] border border-[#c59b63]/35 overflow-hidden"
              >
                <div className="flex items-center justify-between px-6 py-4 border-b border-[#c59b63]/20">
                  <div className="flex items-center gap-3">
                    <Volume2 className="w-4 h-4 text-[#ecbf84]" />
                    <span className="label-caps text-[#ecbf84]">
                      NOIR CAFÉ — Sensory Film Storyboard
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFilmOpen(false)}
                    aria-label="Close film preview"
                    className="p-1.5 text-[#d2c4b5] hover:text-[#f9f6f0] cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="relative aspect-video bg-[#140d08] overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeReel}
                      initial={{ opacity: 0, scale: 1.06 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.8 }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={FILM_CHAPTERS[activeReel].image}
                        alt={FILM_CHAPTERS[activeReel].title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 900px"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#140d08] via-[#140d08]/25 to-transparent" />
                    </motion.div>
                  </AnimatePresence>

                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                    <div className="label-caps text-[#ecbf84] mb-2">
                      {FILM_CHAPTERS[activeReel].code}
                    </div>
                    <h3 className="font-editorial text-2xl md:text-3xl text-[#f9f6f0]">
                      {FILM_CHAPTERS[activeReel].title}
                    </h3>
                    <p className="text-sm text-[#e8dfd3]/85 max-w-xl mt-2">
                      {FILM_CHAPTERS[activeReel].caption}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 border-t border-[#c59b63]/20 bg-[#231914]">
                  {FILM_CHAPTERS.map((reel, idx) => (
                    <button
                      key={reel.code}
                      type="button"
                      onClick={() => setActiveReel(idx)}
                      className={`p-4 text-left border-r last:border-r-0 border-[#c59b63]/15 transition-colors cursor-pointer ${
                        activeReel === idx
                          ? "bg-[#2d211a] text-[#ecbf84]"
                          : "text-[#d2c4b5]/70 hover:text-[#f9f6f0]"
                      }`}
                    >
                      <div className="text-[10px] tracking-[0.2em] uppercase">
                        {reel.code}
                      </div>
                      <div className="text-xs font-medium mt-1 truncate">
                        {reel.title}
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </ModalPortal>
    </section>
  );
}
