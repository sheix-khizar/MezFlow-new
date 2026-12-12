'use client';

import React, { useState, useEffect, useMemo } from "react";
import { MenuItem, ModifierGroup, ModifierOption, SelectedModifier } from "@/types/menu";
import { X, Plus, Minus, Flame, ShieldCheck, Check, Sparkles } from "lucide-react";

interface ItemModalProps {
  item: MenuItem | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (payload: {
    item: MenuItem;
    selectedModifiers: SelectedModifier[];
    specialInstructions: (spiceLevel !== "Medium" ? "[Spice: " + spiceLevel + "] " : "") + specialInstructions,
    quantity: number;
    calculatedTotal: number;
  }) => void;
}

export function ItemModal({
  item,
  isOpen,
  onClose,
  onAddToCart,
}: ItemModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [specialInstructions, setSpecialInstructions] = useState("");
  const [spiceLevel, setSpiceLevel] = useState<string>("Medium");
  const [selections, setSelections] = useState<Record<string, string[]>>({});

  useEffect(() => {
    if (!item || !isOpen) {
      setSelections({});
      setQuantity(1);
      setSpecialInstructions("");
      setSpiceLevel("Medium");
      return;
    }

    const initial: Record<string, string[]> = {};
    for (const grp of item.modifier_groups || []) {
      const defaults = grp.options.filter((o) => o.is_default).map((o) => o.id);
      if (defaults.length > 0) {
        initial[grp.id] = grp.selection_type === "single" ? [defaults[0]] : defaults;
      } else if (grp.is_required && grp.selection_type === "single" && grp.options.length > 0) {
        initial[grp.id] = [grp.options[0].id];
      } else {
        initial[grp.id] = [];
      }
    }
    setSelections(initial);
  }, [item, isOpen]);

  const unitPrice = useMemo(() => {
    if (!item) return 0;
    let total = item.price;
    for (const grp of item.modifier_groups || []) {
      const selectedIds = selections[grp.id] || [];
      for (const opt of grp.options) {
        if (selectedIds.includes(opt.id)) {
          total += opt.price_delta;
        }
      }
    }
    return total;
  }, [item, selections]);

  const totalPrice = unitPrice * quantity;

  const handleToggleOption = (group: ModifierGroup, option: ModifierOption) => {
    const current = selections[group.id] || [];
    if (group.selection_type === "single") {
      setSelections(prev => ({ ...prev, [group.id]: [option.id] }));
    } else {
      if (current.includes(option.id)) {
        setSelections(prev => ({ ...prev, [group.id]: current.filter(id => id !== option.id) }));
      } else {
        if (group.max_selections && current.length >= group.max_selections) return;
        setSelections(prev => ({ ...prev, [group.id]: [...current, option.id] }));
      }
    }
  };

  const handleConfirmAdd = () => {
    if (!item) return;

    const formattedModifiers: SelectedModifier[] = [];
    for (const grp of item.modifier_groups || []) {
      const selectedIds = selections[grp.id] || [];
      for (const opt of grp.options) {
        if (selectedIds.includes(opt.id)) {
          formattedModifiers.push({
            group_id: grp.id,
            group_name: grp.name,
            option_id: opt.id,
            option_name: opt.name,
            price_delta: opt.price_delta,
          });
        }
      }
    }

    onAddToCart({
      item,
      selectedModifiers: formattedModifiers,
      specialInstructions: (spiceLevel !== "Medium" ? "[Spice: " + spiceLevel + "] " : "") + specialInstructions,
      quantity,
      calculatedTotal: totalPrice,
    });
    onClose();
  };

  if (!isOpen || !item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-0 sm:p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-lg bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] sm:max-h-[85vh]">
        
        {/* Header Image & Close */}
        <div className="relative h-48 sm:h-56 bg-slate-900 flex-shrink-0">
          <img
            src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80"
            alt={item.name}
            className="w-full h-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-black/50 hover:bg-black/80 text-white w-9 h-9 rounded-full flex items-center justify-center transition-all backdrop-blur-md"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <span className="bg-brand-pink text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full tracking-wide uppercase shadow">
              Customizable
            </span>
            <h2 className="text-xl sm:text-2xl font-black mt-1 leading-tight">{item.name}</h2>
            <p className="text-xs text-amber-300 font-semibold">{item.name_ur}</p>
          </div>
        </div>

        {/* Scrollable Customization Options */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">{item.description}</p>

          {/* Spice Level Selector */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1">
                <Flame className="w-4 h-4 text-red-500" /> Choose Spice Level
              </label>
              <span className="text-xs text-slate-400 font-medium">Optional</span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {["Mild", "Medium", "Hot", "Extra Hot"].map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setSpiceLevel(level)}
                  className={py-2 px-1 rounded-xl text-xs font-bold transition-all border }
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          {/* Dynamic Modifier Groups */}
          {(item.modifier_groups || []).map((grp) => (
            <div key={grp.id} className="border-t border-slate-100 pt-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h4 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                    {grp.name}
                    {grp.is_required && (
                      <span className="text-[10px] bg-red-100 text-red-600 px-1.5 py-0.5 rounded font-bold uppercase">Required</span>
                    )}
                  </h4>
                  <p className="text-xs text-slate-400">{grp.name_ur}</p>
                </div>
                <span className="text-[11px] text-slate-400 font-medium">
                  {grp.selection_type === "single" ? "Select 1" : "Select multiple"}
                </span>
              </div>

              <div className="space-y-2">
                {grp.options.map((opt) => {
                  const isSelected = (selections[grp.id] || []).includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleToggleOption(grp, opt)}
                      className={w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all }
                    >
                      <div className="flex items-center gap-3">
                        <div className={w-5 h-5 rounded- border flex items-center justify-center transition-colors }>
                          {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                        <div>
                          <span className="font-bold text-xs sm:text-sm block">{opt.name}</span>
                          <span className="text-[11px] text-slate-400 block">{opt.name_ur}</span>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-slate-900">
                        {opt.price_delta > 0 ? +Rs.  : "Free"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Special Instructions */}
          <div className="border-t border-slate-100 pt-4">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-2">
              Special Instructions
            </label>
            <textarea
              rows={2}
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              placeholder="e.g. Less oil, no onion, extra napkins..."
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-pink/50 resize-none"
            />
          </div>
        </div>

        {/* Footer: Quantity & Confirm CTA */}
        <div className="p-4 bg-white border-t border-slate-200 flex items-center justify-between gap-4 flex-shrink-0">
          <div className="flex items-center bg-slate-100 border border-slate-200 rounded-xl p-1">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center text-slate-700 hover:bg-slate-200 transition-colors"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-10 text-center font-extrabold text-slate-900 text-sm">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center text-slate-700 hover:bg-slate-200 transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={handleConfirmAdd}
            className="flex-1 bg-brand-pink hover:bg-brand-dark text-white font-bold py-3.5 px-4 rounded-xl shadow-lg flex items-center justify-between transition-all active:scale-95"
          >
            <span>Add to Order</span>
            <span className="text-base font-extrabold">Rs. {totalPrice.toLocaleString()}</span>
          </button>
        </div>

      </div>
    </div>
  );
}
