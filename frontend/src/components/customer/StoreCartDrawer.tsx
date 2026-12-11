"use client";

import React, { useState } from "react";
import { X, Trash2, MapPin, Clock, Users, CreditCard, Banknote, Smartphone, ArrowRight } from "lucide-react";
import { FulfillmentMode } from "./FulfillmentHeader";
import { MenuItem, SelectedModifier } from "@/types/menu";

export interface StoreCartItem {
  id: string;
  item: MenuItem;
  selectedModifiers: SelectedModifier[];
  specialInstructions: string;
  quantity: number;
  calculatedTotal: number;
}

interface StoreCartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: StoreCartItem[];
  mode: FulfillmentMode;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  onOrderSuccess: (orderId: string, details: { mode: FulfillmentMode; paymentMethod: string; total: number }) => void;
  isUrdu?: boolean;
}

export function StoreCartDrawer({
  isOpen,
  onClose,
  items,
  mode,
  onRemoveItem,
  onClearCart,
  onOrderSuccess,
  isUrdu = false,
}: StoreCartDrawerProps) {
  const [address, setAddress] = useState("House 12, Street 4, F-7/2, Islamabad");
  const [bookingTime, setBookingTime] = useState("19:30");
  const [partySize, setPartySize] = useState(4);
  const [tableNumber, setTableNumber] = useState("Table 5");
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "card" | "wallet">("cash");
  const [isPlacing, setIsPlacing] = useState(false);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, i) => sum + i.calculatedTotal, 0);
  const deliveryFee = mode === "delivery" ? 150 : 0;
  const tax = Math.round(subtotal * 0.05);
  const grandTotal = subtotal + deliveryFee + tax;

  const handleCheckout = () => {
    setIsPlacing(true);
    setTimeout(() => {
      setIsPlacing(false);
      const mockOrderId = `MF-${Math.floor(1000 + Math.random() * 9000)}`;
      onClearCart();
      onOrderSuccess(mockOrderId, { mode, paymentMethod, total: grandTotal });
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm">
      <div className="w-full max-w-md bg-surface-dark border-l border-surface-border h-full flex flex-col shadow-2xl">
        <div className="p-4 border-b border-surface-border flex items-center justify-between bg-surface-card">
          <div>
            <h2 className="text-base font-black text-white">
              {isUrdu ? "آپ کا آرڈر" : "Your Checkout"}
            </h2>
            <p className="text-[11px] text-pinkBrand-400 font-bold uppercase tracking-wider">
              {mode === "delivery" && "Direct Home Delivery"}
              {mode === "takeaway" && "Takeaway Self-Pickup"}
              {mode === "prebook" && "Pre-Book Table & Food"}
              {mode === "qr_table" && "In-Restaurant Table Order"}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-surface-dark text-slate-400 hover:text-white border border-surface-border"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-5">
          <div className="space-y-3">
            {items.map((cartItem) => (
              <div
                key={cartItem.id}
                className="bg-surface-card p-3 rounded-2xl border border-surface-border flex items-start justify-between gap-3"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black bg-pinkBrand-500/20 text-pinkBrand-400 px-2 py-0.5 rounded-lg">
                      {cartItem.quantity}x
                    </span>
                    <h4 className="text-sm font-bold text-white">{cartItem.item.name}</h4>
                  </div>
                  {cartItem.selectedModifiers.length > 0 && (
                    <p className="text-[11px] text-slate-400 mt-1">
                      {cartItem.selectedModifiers.map((m) => m.option_name).join(", ")}
                    </p>
                  )}
                  {cartItem.specialInstructions && (
                    <p className="text-[11px] text-amber-400/90 italic mt-0.5">
                      Note: {cartItem.specialInstructions}
                    </p>
                  )}
                </div>
                <div className="text-right">
                  <span className="text-sm font-black text-white block">
                    Rs. {cartItem.calculatedTotal.toLocaleString()}
                  </span>
                  <button
                    type="button"
                    onClick={() => onRemoveItem(cartItem.id)}
                    className="text-rose-400 hover:text-rose-300 text-xs mt-1 inline-flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-surface-card p-4 rounded-2xl border border-surface-border space-y-3">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-300">
              {mode === "delivery" && "Delivery Address"}
              {mode === "takeaway" && "Pickup Details"}
              {mode === "prebook" && "Table Reservation Details"}
              {mode === "qr_table" && "Table Confirmation"}
            </h3>

            {mode === "delivery" && (
              <div className="relative">
                <MapPin className="w-4 h-4 text-pinkBrand-500 absolute left-3 top-3" />
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-surface-dark border border-surface-border text-xs text-white"
                  placeholder="Enter delivery address..."
                />
              </div>
            )}

            {mode === "prebook" && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] text-slate-400 block mb-1">Arrival Time</label>
                  <div className="relative">
                    <Clock className="w-3.5 h-3.5 text-pinkBrand-500 absolute left-2.5 top-2.5" />
                    <input
                      type="time"
                      value={bookingTime}
                      onChange={(e) => setBookingTime(e.target.value)}
                      className="w-full pl-8 pr-2 py-2 rounded-xl bg-surface-dark border border-surface-border text-xs text-white"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 block mb-1">Guests & Table</label>
                  <div className="relative">
                    <Users className="w-3.5 h-3.5 text-pinkBrand-500 absolute left-2.5 top-2.5" />
                    <select
                      value={partySize}
                      onChange={(e) => setPartySize(Number(e.target.value))}
                      className="w-full pl-8 pr-2 py-2 rounded-xl bg-surface-dark border border-surface-border text-xs text-white"
                    >
                      <option value={2}>2 Guests (T-2)</option>
                      <option value={4}>4 Guests (T-5)</option>
                      <option value={6}>6 Guests (T-8)</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {mode === "qr_table" && (
              <input
                type="text"
                value={tableNumber}
                onChange={(e) => setTableNumber(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-surface-dark border border-surface-border text-xs text-white font-bold"
              />
            )}

            {mode === "takeaway" && (
              <div className="text-xs text-slate-300 flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-400" />
                <span>Ready for pickup at counter in ~20 mins</span>
              </div>
            )}
          </div>

          <div className="bg-surface-card p-4 rounded-2xl border border-surface-border space-y-2.5">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-300">
              Payment Method
            </h3>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setPaymentMethod("cash")}
                className={`p-2.5 rounded-xl border text-center transition-all ${
                  paymentMethod === "cash"
                    ? "bg-pinkBrand-500/20 border-pinkBrand-500 text-white"
                    : "bg-surface-dark border-surface-border text-slate-400"
                }`}
              >
                <Banknote className="w-4 h-4 mx-auto mb-1 text-emerald-400" />
                <span className="text-[11px] font-bold block">Cash</span>
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod("card")}
                className={`p-2.5 rounded-xl border text-center transition-all ${
                  paymentMethod === "card"
                    ? "bg-pinkBrand-500/20 border-pinkBrand-500 text-white"
                    : "bg-surface-dark border-surface-border text-slate-400"
                }`}
              >
                <CreditCard className="w-4 h-4 mx-auto mb-1 text-sky-400" />
                <span className="text-[11px] font-bold block">Card / Pay</span>
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod("wallet")}
                className={`p-2.5 rounded-xl border text-center transition-all ${
                  paymentMethod === "wallet"
                    ? "bg-pinkBrand-500/20 border-pinkBrand-500 text-white"
                    : "bg-surface-dark border-surface-border text-slate-400"
                }`}
              >
                <Smartphone className="w-4 h-4 mx-auto mb-1 text-amber-400" />
                <span className="text-[11px] font-bold block">JazzCash</span>
              </button>
            </div>
          </div>

        </div>
        <div className="p-4 border-t border-surface-border bg-surface-card space-y-3">
          <div className="space-y-1 text-xs">
            <div className="flex justify-between text-slate-400">
              <span>Subtotal</span>
              <span>Rs. {subtotal.toLocaleString()}</span>
            </div>
            {deliveryFee > 0 && (
              <div className="flex justify-between text-slate-400">
                <span>Rider Delivery Fee</span>
                <span>Rs. {deliveryFee}</span>
              </div>
            )}
            <div className="flex justify-between text-slate-400">
              <span>Tax (5%)</span>
              <span>Rs. {tax.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-base font-black text-white pt-1 border-t border-surface-border">
              <span>Total</span>
              <span className="text-pinkBrand-400">Rs. {grandTotal.toLocaleString()}</span>
            </div>
          </div>

          <button
            type="button"
            disabled={isPlacing || items.length === 0}
            onClick={handleCheckout}
            className="w-full py-3.5 rounded-2xl bg-pinkBrand-500 hover:bg-pinkBrand-600 disabled:opacity-50 text-white font-black text-sm shadow-xl shadow-pinkBrand-500/30 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
          >
            {isPlacing ? (
              <span>Processing Order...</span>
            ) : (
              <>
                <span>Confirm & Place Order</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
}