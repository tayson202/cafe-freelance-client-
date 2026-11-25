"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUp, Check } from "lucide-react";
import { PRESS_QUOTES } from "@/data/cafeData";
import { prefersReducedMotion, registerGsapPlugins } from "@/lib/gsap";

export default function JournalFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);

  const [journalEmail, setJournalEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const { gsap } = registerGsapPlugins();
    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      if (reduced || !watermarkRef.current) return;

      gsap.fromTo(
        watermarkRef.current,
        { xPercent: -6 },
        {
          xPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top bottom",
            end: "bottom bottom",
            scrub: true,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleJournalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!journalEmail.trim()) return;
    setSubscribed(true);
    setJournalEmail("");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      ref={footerRef}
      className="relative bg-[#1a120d] border-t border-[#c59b63]/20 overflow-hidden"
    >
      {/* The Reserve Journal Card */}
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 pt-20 md:pt-28">
        <div className="bg-[#231914] border border-[#c59b63]/25 p-8 md:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-lg">
            <span className="block label-caps text-[#c59b63] mb-2">
              Exclusive Release Dispatch
            </span>
            <h3 className="font-editorial text-3xl md:text-4xl text-[#f9f6f0]">
              The Reserve Journal
            </h3>
            <p className="text-sm font-light text-[#d2c4b5]/80 mt-2 leading-relaxed">
              Receive private invitations to micro-lot releases, seasonal harvest
              monographs, and nocturnal salon tastings in Le Marais.
            </p>
          </div>

          {subscribed ? (
            <div className="inline-flex items-center gap-3 px-6 py-4 bg-[#1a120d] border border-[#c59b63] text-sm text-[#ecbf84]">
              <Check className="w-4 h-4" />
              <span>Welcome to The Reserve Journal. Your next dispatch awaits.</span>
            </div>
          ) : (
            <form
              onSubmit={handleJournalSubmit}
              className="w-full lg:w-auto lg:min-w-[420px] flex flex-col sm:flex-row gap-3"
            >
              <input
                type="email"
                required
                value={journalEmail}
                onChange={(e) => setJournalEmail(e.target.value)}
                placeholder="YOUR EMAIL ADDRESS"
                aria-label="Email address for The Reserve Journal"
                className="flex-1 px-4 py-3.5 bg-[#2d211a] border border-[#e8dfd3]/20 focus:border-[#c59b63] focus:outline-none text-xs tracking-[0.14em] text-[#f9f6f0] placeholder:text-[#f4efe6]/40"
              />
              <button
                type="submit"
                className="px-6 py-3.5 bg-[#c59b63] hover:bg-[#d4af37] text-[#1a120d] label-caps font-semibold transition-colors cursor-pointer shrink-0"
              >
                Join
              </button>
            </form>
          )}
        </div>

        {/* Press Recognition Row */}
        <div className="py-16 border-b border-[#c59b63]/15">
          <div className="text-center label-caps text-[#9b8f81] mb-10">
            Critically Acclaimed &amp; Celebrated In
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {PRESS_QUOTES.map((press) => (
              <div key={press.publication} className="px-2">
                <div className="font-editorial italic text-2xl text-[#f9f6f0] mb-2">
                  {press.publication}
                </div>
                <p className="text-xs font-light text-[#d2c4b5]/75 leading-relaxed">
                  {press.quote}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Brand Bar + Monumental Scrubbing Watermark */}
        <div className="py-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#c59b63]/15">
          <div className="flex items-center gap-4">
            <span className="font-editorial text-xl text-[#f9f6f0]">
              Atelier <span className="italic text-[#ecbf84]">Noir &amp; Crème</span>
            </span>
            <span className="hidden sm:inline text-[10px] tracking-[0.2em] uppercase text-[#9b8f81]">
              Paris &bull; Le Marais &bull; Kyoto
            </span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 label-caps text-[#ecbf84] hover:text-[#f9f6f0] transition-colors cursor-pointer"
          >
            <span>Back To Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Monumental Watermark */}
      <div className="py-6 overflow-hidden select-none pointer-events-none">
        <div
          ref={watermarkRef}
          className="font-editorial text-[14vw] leading-[0.88] tracking-tight text-[#f0dfd6]/[0.035] whitespace-nowrap text-center will-change-transform"
        >
          ATELIER NOIR
        </div>
      </div>

      {/* Bottom 4-Column Footer */}
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 pb-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#c59b63]/15">
          <div className="md:col-span-4">
            <div className="font-editorial text-xl text-[#f9f6f0] mb-3">
              Atelier Noir &amp; Crème
            </div>
            <p className="text-xs font-light leading-relaxed text-[#d2c4b5]/75 max-w-xs">
              An avant-garde coffee sanctuary celebrating vintage extraction rituals, rare
              single-origin harvests, and architectural calm.
            </p>
            <div className="mt-5 text-[10px] tracking-[0.2em] uppercase text-[#c59b63]">
              Paris &bull; Kyoto &bull; Milan
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="label-caps text-[#9b8f81] mb-4">Menu &amp; Salon</div>
            <ul className="space-y-2.5 text-xs text-[#d2c4b5]/85">
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo("menu")}
                  className="hover:text-[#ecbf84] transition-colors cursor-pointer"
                >
                  Signature Flights
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo("menu")}
                  className="hover:text-[#ecbf84] transition-colors cursor-pointer"
                >
                  Single-Origin Pour-Over
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo("menu")}
                  className="hover:text-[#ecbf84] transition-colors cursor-pointer"
                >
                  Artisanal Patisserie
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo("reservation")}
                  className="hover:text-[#ecbf84] transition-colors cursor-pointer"
                >
                  5-Course Omakase
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="label-caps text-[#9b8f81] mb-4">Discovery</div>
            <ul className="space-y-2.5 text-xs text-[#d2c4b5]/85">
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo("story")}
                  className="hover:text-[#ecbf84] transition-colors cursor-pointer"
                >
                  Origin &amp; Philosophy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo("space")}
                  className="hover:text-[#ecbf84] transition-colors cursor-pointer"
                >
                  The Sanctuary
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo("craft")}
                  className="hover:text-[#ecbf84] transition-colors cursor-pointer"
                >
                  The Methodology
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo("archive")}
                  className="hover:text-[#ecbf84] transition-colors cursor-pointer"
                >
                  Visual Archive
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className="label-caps text-[#9b8f81] mb-4">Salon Concierge</div>
            <p className="text-xs font-light text-[#d2c4b5]/75 leading-relaxed">
              842 Rue de l&apos;Élite, Cour des Miracles
              <br />
              75001 Le Marais, Paris
              <br />
              concierge@ateliernoir.paris
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-[10px] tracking-[0.18em] uppercase text-[#9b8f81]">
          <span>&copy; 2026 Atelier Noir &amp; Crème. All Rights Reserved.</span>
          <div className="flex items-center gap-6">
            <span>Crafted With Precision</span>
            <span>Parisian Salon</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
