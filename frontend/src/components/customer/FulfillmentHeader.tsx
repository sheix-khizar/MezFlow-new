"use client";

import React from "react";
import { Bike, ShoppingBag, CalendarClock, QrCode, Clock, Star, MapPin, ChevronDown } from "lucide-react";

export type FulfillmentMode = "delivery" | "takeaway" | "prebook" | "qr_table";

interface FulfillmentHeaderProps {
  mode: FulfillmentMode;
  onModeChange: (mode: FulfillmentMode) => void;
  restaurantName?: string;
  rating?: number;
  prepTimeMinutes?: number;
  isUrdu?: boolean;
  selectedAddress?: string;
  onAddressClick?: () => void;
}

export function FulfillmentHeader({
  mode,
  onModeChange,
  restaurantName = "MezFlow Restaurant & Grill",
  rating = 4.8,
  prepTimeMinutes = 25,
  isUrdu = false,
  selectedAddress = "Islamabad, F-7 Markaz",
  onAddressClick,
}: FulfillmentHeaderProps) {
  return (
    <header className="relative bg-gradient-to-b from-surface-dark via-surface-card to-surface-dark border-b border-surface-border text-white px-4 pt-4 pb-5 rounded-b-3xl shadow-2xl">
      <div className="flex items-center justify-between gap-3 mb-4 max-w-5xl mx-auto">
        <button
          type="button"
          onClick={onAddressClick}
          className="flex items-center gap-2 bg-surface-dark/80 hover:bg-surface-border/50 border border-surface-border px-3.5 py-2 rounded-2xl text-xs transition-all active:scale-95 group shadow-sm"
        >
          <MapPin className="w-4 h-4 text-pinkBrand-500 shrink-0 group-hover:animate-bounce" />
          <div className="text-left rtl:text-right min-w-0">
            <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 block leading-tight">
              {isUrdu ? "ترسیل کا مقام" : "Deliver to"}
            </span>
            <span className="font-bold text-slate-100 truncate block max-w-[160px] xs:max-w-[220px]">
              {selectedAddress}
            </span>
          </div>
          <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0 ml-1" />
        </button>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2.5 py-1 rounded-full text-xs font-extrabold">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>{rating}</span>
          </span>
          <span className="inline-flex items-center gap-1 bg-pinkBrand-500/10 text-pinkBrand-400 border border-pinkBrand-500/20 px-2.5 py-1 rounded-full text-xs font-bold">
            <Clock className="w-3.5 h-3.5" />
            <span>{prepTimeMinutes} {isUrdu ? "منٹ" : "mins"}</span>
          </span>
        </div>
      </div>

      <div className="max-w-5xl mx-auto mb-5 flex flex-col xs:flex-row items-center justify-between gap-4">
        <div>
          <h1 className="text-xl xs:text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <span>{restaurantName}</span>
            <span className="text-[10px] bg-pinkBrand-500 text-white font-black px-2 py-0.5 rounded-md uppercase tracking-widest shadow-md">
              Verified
            </span>
          </h1>
          <p className="text-xs text-slate-400 font-medium mt-0.5">
            {isUrdu
              ? "پاکستانی، بی بی کیو اور گرل ڈشز — فاسٹ اور لائیو آرڈرنگ"
              : "Pakistani, BBQ, Grill & Fast Casual — Live Delivery & Dining"}
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-2 xs:grid-cols-4 gap-2 bg-surface-dark/90 p-1.5 rounded-2xl border border-surface-border shadow-inner">
          <button
            type="button"
            onClick={() => onModeChange("delivery")}
            className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-black transition-all ${
              mode === "delivery"
                ? "bg-pinkBrand-500 text-white shadow-lg shadow-pinkBrand-500/30 scale-[1.02]"
                : "text-slate-400 hover:text-white hover:bg-surface-card"
            }`}
          >
            <Bike className="w-4 h-4" />
            <span>{isUrdu ? "ڈیلیوری" : "Delivery"}</span>
          </button>

          <button
            type="button"
            onClick={() => onModeChange("takeaway")}
            className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-black transition-all ${
              mode === "takeaway"
                ? "bg-pinkBrand-500 text-white shadow-lg shadow-pinkBrand-500/30 scale-[1.02]"
                : "text-slate-400 hover:text-white hover:bg-surface-card"
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>{isUrdu ? "ٹیک اوے" : "Takeaway"}</span>
          </button>

          <button
            type="button"
            onClick={() => onModeChange("prebook")}
            className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-black transition-all ${
              mode === "prebook"
                ? "bg-pinkBrand-500 text-white shadow-lg shadow-pinkBrand-500/30 scale-[1.02]"
                : "text-slate-400 hover:text-white hover:bg-surface-card"
            }`}
          >
            <CalendarClock className="w-4 h-4" />
            <span>{isUrdu ? "ٹیبل بکنگ" : "Pre-Book"}</span>
          </button>

          <button
            type="button"
            onClick={() => onModeChange("qr_table")}
            className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-black transition-all ${
              mode === "qr_table"
                ? "bg-pinkBrand-500 text-white shadow-lg shadow-pinkBrand-500/30 scale-[1.02]"
                : "text-slate-400 hover:text-white hover:bg-surface-card"
            }`}
          >
            <QrCode className="w-4 h-4" />
            <span>{isUrdu ? "کیو آر ٹیبل" : "Table QR"}</span>
          </button>
        </div>
      </div>
    </header>
  );
}