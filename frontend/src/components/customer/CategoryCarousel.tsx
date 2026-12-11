"use client";

import React from "react";
import { MenuCategory } from "@/types/menu";
import { Utensils, Flame, Sparkles, Coffee, IceCream, Pizza } from "lucide-react";

interface CategoryCarouselProps {
  categories: MenuCategory[];
  activeCategoryId: string;
  onSelectCategory: (categoryId: string) => void;
  isUrdu?: boolean;
}

export function CategoryCarousel({
  categories,
  activeCategoryId,
  onSelectCategory,
  isUrdu = false,
}: CategoryCarouselProps) {
  if (!categories || categories.length === 0) return null;

  const getCategoryIcon = (name: string) => {
    const lower = name.toLowerCase();
    if (lower.includes("bbq") || lower.includes("grill")) return <Flame className="w-4 h-4 text-amber-500" />;
    if (lower.includes("beverage") || lower.includes("drink")) return <Coffee className="w-4 h-4 text-sky-400" />;
    if (lower.includes("dessert") || lower.includes("sweet")) return <IceCream className="w-4 h-4 text-pink-400" />;
    if (lower.includes("fast") || lower.includes("burger")) return <Pizza className="w-4 h-4 text-orange-400" />;
    if (lower.includes("deal") || lower.includes("special")) return <Sparkles className="w-4 h-4 text-yellow-400" />;
    return <Utensils className="w-4 h-4 text-pinkBrand-400" />;
  };

  return (
    <div className="sticky top-0 z-30 bg-surface-dark/95 backdrop-blur-md border-b border-surface-border py-3 px-4 shadow-xl">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar scroll-smooth py-1">
          {categories.map((cat) => {
            const isActive = activeCategoryId === cat.id;
            const displayName = isUrdu && cat.name_ur ? cat.name_ur : cat.name;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-black whitespace-nowrap transition-all shrink-0 border ${
                  isActive
                    ? "bg-pinkBrand-500 text-white border-pinkBrand-400 shadow-lg shadow-pinkBrand-500/25 scale-105"
                    : "bg-surface-card hover:bg-surface-border/60 text-slate-300 border-surface-border hover:border-slate-700"
                }`}
              >
                {getCategoryIcon(cat.name)}
                <span>{displayName}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                    isActive ? "bg-white/20 text-white" : "bg-surface-dark text-slate-400"
                  }`}
                >
                  {cat.items?.length || 0}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}