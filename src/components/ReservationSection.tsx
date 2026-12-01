"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, Copy, MapPin, Phone, Mail, ArrowRight, Sparkles } from "lucide-react";
import { EXPERIENCE_OPTIONS, TIME_SLOTS } from "@/data/cafeData";
import { prefersReducedMotion, registerGsapPlugins } from "@/lib/gsap";

interface ReservationSectionProps {
  experience: string;
  onExperienceChange: (value: string) => void;
  notes: string;
  onNotesChange: (value: string) => void;
}

export default function ReservationSection({
  experience,
  onExperienceChange,
  notes,
  onNotesChange,
}: ReservationSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const [guests, setGuests] = useState("2 Guests (Counter Seating)");
  const [date, setDate] = useState("2026-12-04");
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[3]);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [sommelierBriefing, setSommelierBriefing] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  useEffect(() => {
    const { gsap } = registerGsapPlugins();
    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(".res-stagger", { opacity: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        ".res-stagger",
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          guests,
          experience,
          date,
          timeSlot,
          fullName,
          email,
          notes,
          sommelierBriefing,
        }),
      });

      const payload: {
        success: boolean;
        data?: { referenceId?: string };
        error?: string;
      } = await response.json();

      if (!response.ok || !payload.success || !payload.data?.referenceId) {
        setSubmitError(
          payload.error || "Unable to complete reservation. Please review your details."
        );
        return;
      }

      setSubmittedRef(payload.data.referenceId);
    } catch {
      setSubmitError("Network interruption. Please try again momentarily.");
    } finally {
      setSubmitting(false);
    }
  };

  const copyValue = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <section
      id="reservation"
      ref={sectionRef}
      className="relative py-24 md:py-32 lg:py-40 bg-[#140d08] border-t border-[#c59b63]/15"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16">
        {/* Chapter Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#c59b63]/20">
          <div>
            <span className="res-stagger block label-caps text-[#c59b63] mb-3">
              Chapter 06
            </span>
            <h2 className="res-stagger font-editorial text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.08] text-[#f9f6f0] font-normal">
              Rendez-Vous &amp; <span className="italic text-[#ecbf84]">Inquiries</span>
            </h2>
          </div>
          <p className="res-stagger text-sm font-light text-[#d2c4b5]/80 max-w-md lg:text-right">
            We welcome walk-in guests to our salon espresso bar, while omakase tasting
            flights require prior reservation.
          </p>
        </div>

        {/* 12-Column Grid: Reservation Form + Sanctuary Location */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Interactive Booking Card */}
          <div className="res-stagger lg:col-span-7 bg-[#231914] border border-[#c59b63]/25 p-6 sm:p-8 md:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#c59b63]/20">
              <h3 className="font-editorial text-2xl md:text-3xl text-[#f9f6f0]">
                Reserve Your Sensory Flight
              </h3>
              <span className="label-caps text-[#ecbf84]">
                Concierge Confirmation
              </span>
            </div>

            {submittedRef ? (
              <div className="py-12 text-center space-y-5">
                <div className="w-12 h-12 mx-auto border border-[#d4af37] bg-[#1a120d] flex items-center justify-center text-[#d4af37]">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div className="label-caps text-[#c59b63]">
                  Dossier Reference &bull; {submittedRef}
                </div>
                <h4 className="font-editorial text-3xl text-[#f9f6f0]">
                  We Await Your Arrival,{" "}
                  <span className="italic text-[#ecbf84]">
                    {fullName || "Honored Guest"}
                  </span>
                </h4>
                <p className="max-w-md mx-auto text-sm font-light text-[#e8dfd3]/85 leading-relaxed">
                  Your request for <strong>{guests}</strong> &mdash;{" "}
                  <strong>{experience}</strong> on <strong>{date}</strong> (
                  {timeSlot}) has been registered with our New Cairo concierge.
                </p>
                <div className="pt-4">
                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="px-6 py-3 border border-[#c59b63]/40 hover:border-[#ecbf84] text-[#f9f6f0] label-caps transition-colors cursor-pointer"
                  >
                    Modify Reservation Details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="res-guests"
                      className="block text-[10px] tracking-[0.18em] uppercase text-[#9b8f81] mb-2"
                    >
                      Guest Count
                    </label>
                    <select
                      id="res-guests"
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full px-4 py-3 bg-[#2d211a] border border-[#e8dfd3]/20 focus:border-[#c59b63] focus:outline-none text-sm text-[#f9f6f0] transition-colors"
                    >
                      <option>1 Guest (Solo Contemplation)</option>
                      <option>2 Guests (Counter Seating)</option>
                      <option>3–4 Guests (Travertine Salon)</option>
                      <option>5–6 Guests (Private Alcove)</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="res-experience"
                      className="block text-[10px] tracking-[0.18em] uppercase text-[#9b8f81] mb-2"
                    >
                      Experience Type
                    </label>
                    <select
                      id="res-experience"
                      value={experience}
                      onChange={(e) => onExperienceChange(e.target.value)}
                      className="w-full px-4 py-3 bg-[#2d211a] border border-[#e8dfd3]/20 focus:border-[#c59b63] focus:outline-none text-sm text-[#f9f6f0] transition-colors"
                    >
                      {EXPERIENCE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="res-date"
                      className="block text-[10px] tracking-[0.18em] uppercase text-[#9b8f81] mb-2"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="res-date"
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-4 py-3 bg-[#2d211a] border border-[#e8dfd3]/20 focus:border-[#c59b63] focus:outline-none text-sm text-[#f9f6f0] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="res-time"
                      className="block text-[10px] tracking-[0.18em] uppercase text-[#9b8f81] mb-2"
                    >
                      Time Slot
                    </label>
                    <select
                      id="res-time"
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      className="w-full px-4 py-3 bg-[#2d211a] border border-[#e8dfd3]/20 focus:border-[#c59b63] focus:outline-none text-sm text-[#f9f6f0] transition-colors"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="res-name"
                      className="block text-[10px] tracking-[0.18em] uppercase text-[#9b8f81] mb-2"
                    >
                      Full Name
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      required
                      placeholder="Camille Laurent"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-4 py-3 bg-[#2d211a] border border-[#e8dfd3]/20 focus:border-[#c59b63] focus:outline-none text-sm text-[#f9f6f0] placeholder:text-[#f4efe6]/35 transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="res-email"
                      className="block text-[10px] tracking-[0.18em] uppercase text-[#9b8f81] mb-2"
                    >
                      Contact Email
                    </label>
                    <input
                      id="res-email"
                      type="email"
                      required
                      placeholder="layla@noircafe.eg"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 bg-[#2d211a] border border-[#e8dfd3]/20 focus:border-[#c59b63] focus:outline-none text-sm text-[#f9f6f0] placeholder:text-[#f4efe6]/35 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="res-notes"
                    className="block text-[10px] tracking-[0.18em] uppercase text-[#9b8f81] mb-2"
                  >
                    Allergies or Sensory Considerations
                  </label>
                  <textarea
                    id="res-notes"
                    rows={3}
                    placeholder="Caffeine sensitivity, lactose-free milk preference, or tasting tray notes..."
                    value={notes}
                    onChange={(e) => onNotesChange(e.target.value)}
                    className="w-full px-4 py-3 bg-[#2d211a] border border-[#e8dfd3]/20 focus:border-[#c59b63] focus:outline-none text-sm text-[#f9f6f0] placeholder:text-[#f4efe6]/35 transition-colors resize-none"
                  />
                </div>

                {/* Custom Sharp Square Checkbox (DESIGN.md spec) */}
                <button
                  type="button"
                  onClick={() => setSommelierBriefing((prev) => !prev)}
                  className="flex items-center gap-3 text-left cursor-pointer group"
                >
                  <span
                    className={`w-4 h-4 shrink-0 border flex items-center justify-center transition-colors ${
                      sommelierBriefing
                        ? "bg-[#c59b63] border-[#c59b63]"
                        : "border-[#c59b63]/40 bg-transparent"
                    }`}
                  >
                    {sommelierBriefing && (
                      <span className="w-1.5 h-1.5 bg-[#1a120d]" />
                    )}
                  </span>
                  <span className="text-xs text-[#d2c4b5]/85 group-hover:text-[#f9f6f0] transition-colors">
                    Include complimentary single-origin bean provenance briefing with Head
                    Roaster
                  </span>
                </button>

                {submitError && (
                  <div
                    role="alert"
                    className="px-4 py-3 border border-[#ffb4ab]/45 bg-[#690005]/30 text-xs text-[#ffb4ab]"
                  >
                    {submitError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 bg-[#c59b63] hover:bg-[#d4af37] disabled:opacity-60 disabled:cursor-not-allowed text-[#1a120d] label-caps font-semibold flex items-center justify-center gap-3 transition-all duration-300 amber-glow cursor-pointer"
                >
                  <span>
                    {submitting ? "Confirming With Concierge..." : "Request Private Table"}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <p className="text-[11px] text-center text-[#9b8f81]">
                  No pre-payment required. Complimentary cancellation up to 12 hours prior.
                </p>
              </form>
            )}
          </div>

          {/* Right: Location Coordinates & Stylized Architectural Map */}
          <div className="res-stagger lg:col-span-5 flex flex-col gap-6">
            <div className="bg-[#231914] border border-[#c59b63]/25 p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 label-caps text-[#c59b63] mb-3">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>The New Cairo Sanctuary</span>
                </div>

                <h3 className="font-editorial text-2xl md:text-3xl text-[#f9f6f0]">
                  The Drive by Waterway
                </h3>
                <p className="text-sm text-[#d2c4b5]/85 mt-1">
                  Waterway Two &bull; 5th Settlement, New Cairo, Egypt
                </p>

                {/* Hours Grid */}
                <div className="mt-6 pt-6 border-t border-[#c59b63]/20 grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <div className="text-[10px] tracking-[0.18em] uppercase text-[#9b8f81]">
                      Sunday — Wednesday
                    </div>
                    <div className="text-[#f9f6f0] mt-1 font-medium">
                      09:00 AM — 11:00 PM
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] tracking-[0.18em] uppercase text-[#9b8f81]">
                      Thursday — Saturday
                    </div>
                    <div className="text-[#f9f6f0] mt-1 font-medium">
                      09:00 AM — 12:30 AM
                    </div>
                  </div>
                </div>

                {/* Concierge Contacts with Copy Action */}
                <div className="mt-6 pt-5 border-t border-[#c59b63]/20 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => copyValue("phone", "+20 2 2618 4400")}
                    className="inline-flex items-center gap-2 px-3.5 py-2 border border-[#c59b63]/25 bg-[#1a120d] hover:border-[#c59b63] text-xs text-[#e8dfd3] transition-colors cursor-pointer"
                  >
                    {copiedField === "phone" ? (
                      <Check className="w-3.5 h-3.5 text-[#ecbf84]" />
                    ) : (
                      <Phone className="w-3.5 h-3.5 text-[#c59b63]" />
                    )}
                    <span>+20 2 2618 4400</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => copyValue("email", "concierge@noircafe.eg")}
                    className="inline-flex items-center gap-2 px-3.5 py-2 border border-[#c59b63]/25 bg-[#1a120d] hover:border-[#c59b63] text-xs text-[#e8dfd3] transition-colors cursor-pointer"
                  >
                    {copiedField === "email" ? (
                      <Check className="w-3.5 h-3.5 text-[#ecbf84]" />
                    ) : (
                      <Mail className="w-3.5 h-3.5 text-[#c59b63]" />
                    )}
                    <span>
                      {copiedField === "email"
                        ? "Copied Address"
                        : "concierge@noircafe.eg"}
                    </span>
                    <Copy className="w-3 h-3 text-[#9b8f81]" />
                  </button>
                </div>
              </div>

              {/* Stylized Architectural New Cairo Map */}
              <div className="mt-6 relative h-52 w-full overflow-hidden border border-[#c59b63]/25 bg-[#1a120d]">
                <svg
                  viewBox="0 0 420 210"
                  className="w-full h-full"
                  aria-label="Stylized map of NOIR CAFÉ in 5th Settlement, New Cairo"
                >
                  <rect width="420" height="210" fill="#18110c" />
                  {/* Mohamed Naguib / Ring Axis Curve */}
                  <path
                    d="M -10 185 Q 140 165, 250 182 T 435 168"
                    fill="none"
                    stroke="rgba(197,155,99,0.22)"
                    strokeWidth="18"
                  />
                  {/* New Cairo District Grid Streets */}
                  <g stroke="rgba(197,155,99,0.16)" strokeWidth="1">
                    <line x1="0" y1="52" x2="420" y2="38" />
                    <line x1="0" y1="104" x2="420" y2="96" />
                    <line x1="0" y1="142" x2="420" y2="132" />
                    <line x1="78" y1="0" x2="92" y2="210" />
                    <line x1="168" y1="0" x2="154" y2="210" />
                    <line x1="256" y1="0" x2="270" y2="210" />
                    <line x1="342" y1="0" x2="328" y2="210" />
                  </g>
                  {/* Waterway Courtyard Circle */}
                  <circle
                    cx="210"
                    cy="98"
                    r="38"
                    fill="none"
                    stroke="rgba(197,155,99,0.28)"
                    strokeDasharray="3 4"
                  />
                  <text
                    x="210"
                    y="152"
                    textAnchor="middle"
                    fill="#9b8f81"
                    fontSize="8"
                    letterSpacing="2"
                  >
                    5TH SETTLEMENT &bull; NEW CAIRO
                  </text>
                </svg>

                {/* Animated Pin */}
                <div className="absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  <span className="px-2.5 py-1 bg-[#140d08]/95 border border-[#c59b63] text-[9px] tracking-[0.18em] uppercase text-[#ecbf84] mb-1.5">
                    NOIR CAFÉ
                  </span>
                  <span className="relative flex h-4 w-4">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ecbf84] opacity-50" />
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-[#c59b63] border-2 border-[#140d08]" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
