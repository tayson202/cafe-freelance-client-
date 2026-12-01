"use client";

import React, { useMemo, useState } from "react";
import { EXPERIENCE_OPTIONS, MenuItem } from "@/data/cafeData";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import OriginPhilosophy from "@/components/OriginPhilosophy";
import InteractiveMenu from "@/components/InteractiveMenu";
import SanctuarySection from "@/components/SanctuarySection";
import MethodologySection from "@/components/MethodologySection";
import VisualArchive from "@/components/VisualArchive";
import ReservationSection from "@/components/ReservationSection";
import JournalFooter from "@/components/JournalFooter";
import TastingTrayDrawer, { TrayEntry } from "@/components/TastingTrayDrawer";

export default function HomePage() {
  const [trayEntries, setTrayEntries] = useState<TrayEntry[]>([]);
  const [trayOpen, setTrayOpen] = useState(false);
  const [selectedExperience, setSelectedExperience] = useState<string>(
    EXPERIENCE_OPTIONS[0]
  );
  const [reservationNotes, setReservationNotes] = useState("");

  const trayCount = useMemo(
    () => trayEntries.reduce((acc, entry) => acc + entry.quantity, 0),
    [trayEntries]
  );

  const handleAddToTray = (item: MenuItem) => {
    setTrayEntries((prev) => {
      const existing = prev.find((entry) => entry.item.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.item.id === item.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setTrayEntries((prev) =>
      prev
        .map((entry) =>
          entry.item.id === id
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleRemove = (id: string) => {
    setTrayEntries((prev) => prev.filter((entry) => entry.item.id !== id));
  };

  const handleReserveOmakase = () => {
    setSelectedExperience(EXPERIENCE_OPTIONS[0]);
    document.getElementById("reservation")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleProceedFromTray = () => {
    const summary = trayEntries
      .map((e) => `${e.quantity}x ${e.item.name}`)
      .join(", ");
    if (summary) {
      setReservationNotes(`Tasting Tray Selection: ${summary}`);
    }
    setTrayOpen(false);
    document.getElementById("reservation")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#1a120d] text-[#f0dfd6]">
      <Navbar trayCount={trayCount} onOpenTray={() => setTrayOpen(true)} />

      <main id="main-content">
        <HeroSection />
        <OriginPhilosophy />
        <InteractiveMenu
          onAddToTray={handleAddToTray}
          onReserveOmakase={handleReserveOmakase}
        />
        <SanctuarySection />
        <MethodologySection />
        <VisualArchive />
        <ReservationSection
          experience={selectedExperience}
          onExperienceChange={setSelectedExperience}
          notes={reservationNotes}
          onNotesChange={setReservationNotes}
        />
      </main>

      <JournalFooter />

      <TastingTrayDrawer
        open={trayOpen}
        entries={trayEntries}
        onClose={() => setTrayOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onProceedToReserve={handleProceedFromTray}
      />
    </div>
  );
}
