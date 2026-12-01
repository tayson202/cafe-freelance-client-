"use client";

import React, { useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

interface ModalPortalProps {
  isOpen: boolean;
  onClose: () => void;
  ariaLabel: string;
  children: React.ReactNode;
}

const emptySubscribe = () => () => {};

/**
 * Renders overlays directly into document.body via React Portal to bypass
 * ancestor CSS transform/filter stacking contexts (GSAP/Framer Motion).
 * Uses useSyncExternalStore for hydration-safe client detection, locks body
 * scroll while open, and closes on Escape.
 */
export default function ModalPortal({
  isOpen,
  onClose,
  ariaLabel,
  children,
}: ModalPortalProps) {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isClient || !isOpen) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      className="relative z-[99999]"
    >
      {children}
    </div>,
    document.body
  );
}
