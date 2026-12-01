"use client";

import React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, Trash2, X, ArrowRight } from "lucide-react";
import { MenuItem } from "@/data/cafeData";
import ModalPortal from "@/components/ui/ModalPortal";

export interface TrayEntry {
  item: MenuItem;
  quantity: number;
}

interface TastingTrayDrawerProps {
  open: boolean;
  entries: TrayEntry[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onProceedToReserve: () => void;
}

export default function TastingTrayDrawer({
  open,
  entries,
  onClose,
  onUpdateQty,
  onRemove,
  onProceedToReserve,
}: TastingTrayDrawerProps) {
  const total = entries.reduce(
    (sum, entry) => sum + entry.item.price * entry.quantity,
    0
  );

  return (
    <ModalPortal
      isOpen={open}
      onClose={onClose}
      ariaLabel="Tasting Tray Drawer"
    >
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[99999] bg-[#140d08]/80 backdrop-blur-md flex justify-end"
            onClick={onClose}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              onClick={(e) => e.stopPropagation()}
              aria-label="Tasting Tray Drawer"
              className="w-full max-w-md h-full bg-[#1a120d] border-l border-[#c59b63]/30 flex flex-col justify-between"
            >
              {/* Header */}
              <div className="p-6 border-b border-[#c59b63]/20 flex items-center justify-between">
                <div>
                  <span className="label-caps text-[#c59b63] block">
                    Curated Selection
                  </span>
                  <h3 className="font-editorial text-2xl text-[#f9f6f0] mt-0.5">
                    Your Tasting Tray
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close tasting tray"
                  className="p-2 border border-[#c59b63]/30 text-[#d2c4b5] hover:text-[#f9f6f0] hover:border-[#c59b63] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {entries.length === 0 ? (
                  <div className="py-16 text-center space-y-3">
                    <div className="font-editorial text-xl text-[#f9f6f0]">
                      Your tray is currently empty.
                    </div>
                    <p className="text-xs text-[#9b8f81] max-w-xs mx-auto leading-relaxed">
                      Explore our Répertoire de Saveurs to curate single-origin pours and
                      patisserie pairings for your table reservation.
                    </p>
                  </div>
                ) : (
                  entries.map(({ item, quantity }) => (
                    <div
                      key={item.id}
                      className="flex gap-4 p-3.5 bg-[#231914] border border-[#c59b63]/20"
                    >
                      <div className="relative w-16 h-16 shrink-0 overflow-hidden bg-[#140d08]">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-editorial text-base text-[#f9f6f0] truncate">
                            {item.name}
                          </h4>
                          <button
                            type="button"
                            onClick={() => onRemove(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className="text-[#9b8f81] hover:text-[#ffb4ab] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="text-xs text-[#ecbf84] mt-0.5">
                          EGP {(item.price * quantity).toLocaleString()}
                        </div>

                        <div className="mt-2.5 inline-flex items-center border border-[#c59b63]/30 bg-[#1a120d]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, -1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="p-1.5 text-[#d2c4b5] hover:text-[#f9f6f0] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-3 text-xs text-[#f9f6f0]">{quantity}</span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="p-1.5 text-[#d2c4b5] hover:text-[#f9f6f0] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Footer */}
              <div className="p-6 border-t border-[#c59b63]/20 bg-[#231914] space-y-4">
                <div className="flex items-center justify-between">
                  <span className="label-caps text-[#9b8f81]">Estimated Salon Total</span>
                  <span className="font-editorial text-2xl text-[#ecbf84]">
                    EGP {total.toLocaleString()}
                  </span>
                </div>
                <button
                  type="button"
                  disabled={entries.length === 0}
                  onClick={onProceedToReserve}
                  className="w-full py-3.5 bg-[#c59b63] hover:bg-[#d4af37] disabled:opacity-40 disabled:cursor-not-allowed text-[#1a120d] label-caps font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Attach Selection To Reservation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </ModalPortal>
  );
}
