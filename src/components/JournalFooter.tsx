"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUp, Check, Globe, Heart } from "lucide-react";
import { PRESS_QUOTES } from "@/data/cafeData";
import { prefersReducedMotion, registerGsapPlugins } from "@/lib/gsap";
import NoirLogo from "@/components/NoirLogo";

export default function JournalFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);

  const [journalEmail, setJournalEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [journalError, setJournalError] = useState<string | null>(null);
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

  const handleJournalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!journalEmail.trim() || submitting) return;
    setSubmitting(true);
    setJournalError(null);

    try {
      const response = await fetch("/api/journal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: journalEmail.trim() }),
      });

      const payload: { success: boolean; error?: string } = await response.json();
      if (!response.ok || !payload.success) {
        setJournalError(payload.error || "Please provide a valid email address.");
        return;
      }

      setSubscribed(true);
      setJournalEmail("");
    } catch {
      setJournalError("Connection error. Please try again.");
    } finally {
      setSubmitting(false);
    }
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
              monographs, and nocturnal salon tastings in New Cairo.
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
              className="w-full lg:w-auto lg:min-w-[420px] space-y-2"
            >
              <div className="flex flex-col sm:flex-row gap-3">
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
                  disabled={submitting}
                  className="px-6 py-3.5 bg-[#c59b63] hover:bg-[#d4af37] disabled:opacity-60 text-[#1a120d] label-caps font-semibold transition-colors cursor-pointer shrink-0"
                >
                  {submitting ? "..." : "Join"}
                </button>
              </div>
              {journalError && (
                <p role="alert" className="text-xs text-[#ffb4ab]">
                  {journalError}
                </p>
              )}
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

        {/* Brand Bar */}
        <div className="py-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#c59b63]/15">
          <div className="flex items-center gap-5">
            <NoirLogo size="sm" />
            <span className="hidden sm:inline text-[10px] tracking-[0.2em] uppercase text-[#9b8f81]">
              New Cairo &bull; 5th Settlement &bull; Waterway Two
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
          NOIR CAFÉ
        </div>
      </div>

      {/* Bottom 4-Column Footer */}
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 pb-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#c59b63]/15">
          <div className="md:col-span-4">
            <NoirLogo size="sm" className="items-start mb-4" />
            <p className="text-xs font-light leading-relaxed text-[#d2c4b5]/75 max-w-xs">
              An avant-garde coffee sanctuary in New Cairo celebrating vintage extraction
              rituals, rare single-origin harvests, and architectural calm.
            </p>
            <div className="mt-5 text-[10px] tracking-[0.2em] uppercase text-[#c59b63]">
              New Cairo &bull; 5th Settlement &bull; Egypt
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
            <div className="label-caps text-[#9b8f81] mb-4">New Cairo Concierge</div>
            <p className="text-xs font-light text-[#d2c4b5]/75 leading-relaxed">
              The Drive by Waterway, 5th Settlement
              <br />
              New Cairo, Cairo Governorate, Egypt
              <br />
              concierge@noircafe.eg
            </p>
          </div>
        </div>

        {/* Developer Spotlight Card — Youssef Tamer */}
        <div className="my-10 p-6 md:p-7 bg-[#231914] border border-[#c59b63]/30 relative overflow-hidden">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 shrink-0 border border-[#d4af37]/60 bg-[#1a120d] flex items-center justify-center font-editorial text-lg text-[#ecbf84] tracking-wider">
                YT
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-editorial text-lg md:text-xl text-[#f9f6f0]">
                    Youssef Tamer
                  </h3>
                  <span className="px-2.5 py-0.5 border border-[#c59b63]/40 bg-[#1a120d] text-[10px] tracking-[0.16em] uppercase text-[#ecbf84]">
                    Lead Developer &amp; Architect
                  </span>
                </div>
                <p className="text-xs font-light text-[#d2c4b5]/80 max-w-xl mt-1 leading-relaxed">
                  Software &amp; AI-Native Developer specializing in intelligent
                  full-stack systems, Kotlin, Flutter, and modern web architectures.
                </p>
              </div>
            </div>

            {/* Social & Contact Links */}
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="https://tayson202.github.io/portfolio/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#c59b63]/35 bg-[#1a120d] hover:border-[#c59b63] hover:bg-[#c59b63]/10 text-[10px] font-semibold tracking-[0.16em] uppercase text-[#f9f6f0] transition-colors"
              >
                <Globe className="w-3.5 h-3.5 text-[#ecbf84]" />
                <span>Portfolio</span>
              </a>

              <a
                href="https://wa.me/201203598649"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#c59b63]/35 bg-[#1a120d] hover:border-[#c59b63] hover:bg-[#c59b63]/10 text-[10px] font-semibold tracking-[0.16em] uppercase text-[#f9f6f0] transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-[#ecbf84]" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.311.045-.698.059-1.146-.073-.309-.091-.71-.247-1.215-.466-2.136-.925-3.528-3.111-3.635-3.253-.106-.143-.867-1.154-.867-2.199 0-1.045.548-1.56.744-1.774.195-.214.425-.268.566-.268.14 0 .283.003.407.01.13.007.304-.049.475.362.177.427.606 1.48.659 1.589.054.108.09.236.018.379-.072.144-.108.233-.216.357-.107.125-.226.279-.323.375-.108.107-.221.224-.095.44.127.216.565.932 1.213 1.509.833.742 1.535.972 1.751 1.08.216.107.344.09.472-.054.129-.144.551-.643.699-.863.147-.221.295-.184.496-.11.201.074 1.275.601 1.494.71.219.11.365.163.418.255.053.093.053.539-.091.944z" />
                </svg>
                <span>WhatsApp</span>
              </a>

              <a
                href="https://instagram.com/yousseftamer951?xtok=MThsOWU4ZnpoYnBtNQ%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#c59b63]/35 bg-[#1a120d] hover:border-[#c59b63] hover:bg-[#c59b63]/10 text-[10px] font-semibold tracking-[0.16em] uppercase text-[#f9f6f0] transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-[#ecbf84]" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
                <span>Instagram</span>
              </a>

              <a
                href="https://www.linkedin.com/in/youssef-tamer-169827248"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#c59b63]/35 bg-[#1a120d] hover:border-[#c59b63] hover:bg-[#c59b63]/10 text-[10px] font-semibold tracking-[0.16em] uppercase text-[#f9f6f0] transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-[#ecbf84]" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Engineering Credit */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] tracking-[0.18em] uppercase text-[#9b8f81]">
          <div className="flex flex-wrap items-center gap-1.5">
            <span>&copy; {new Date().getFullYear()} NOIR CAFÉ &mdash; New Cairo Branch. Built &amp; engineered by</span>
            <a
              href="https://tayson202.github.io/portfolio/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#ecbf84] hover:text-[#f9f6f0] underline decoration-[#c59b63]/50 underline-offset-4 transition-colors inline-flex items-center gap-1"
            >
              <span>Youssef Tamer</span>
              <Heart className="w-3 h-3 text-[#c59b63] fill-[#c59b63] inline" />
            </a>
          </div>
          <div className="flex items-center gap-6">
            <span>Crafted With Precision</span>
            <span>New Cairo Salon</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
