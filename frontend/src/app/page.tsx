'use client';

import React, { useState } from "react";
import { FulfillmentHeader } from "@/components/customer/FulfillmentHeader";
import { CategoryCarousel } from "@/components/customer/CategoryCarousel";
import { StoreCartDrawer } from "@/components/customer/StoreCartDrawer";
import { ItemModal } from "@/components/customer/ItemModal";
import { MOCK_MENU_CATEGORIES } from "@/data/mockMenu";
import { MenuItem } from "@/types/menu";
import { Star, Clock, MapPin, Search, Plus, ShieldCheck, Flame, SlidersHorizontal } from "lucide-react";

export default function StorefrontPage() {
  const [fulfillmentMode, setFulfillmentMode] = useState<'delivery' | 'takeaway' | 'pre_book' | 'table_qr'>('delivery');
  const [selectedCategory, setSelectedCategory] = useState<string>(MOCK_MENU_CATEGORIES[0]?.id || "");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [cartItems, setCartItems] = useState<Array<{ item: MenuItem; quantity: number; selectedModifiers: any[] }>>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [modalItem, setModalItem] = useState<MenuItem | null>(null);

  const handleOpenCustomizer = (dish: MenuItem) => {
    setModalItem(dish);
  };

  const handleAddCustomizedToCart = (payload: {
    item: MenuItem;
    selectedModifiers: any[];
    specialInstructions: string;
    quantity: number;
    calculatedTotal: number;
  }) => {
    setCartItems(prev => [
      ...prev,
      {
        item: { ...payload.item, price: payload.calculatedTotal / payload.quantity },
        quantity: payload.quantity,
        selectedModifiers: payload.selectedModifiers,
      }
    ]);
    setIsCartOpen(true);
  };

  const handleQuickAdd = (e: React.MouseEvent, dish: MenuItem) => {
    e.stopPropagation();
    if (dish.modifier_groups && dish.modifier_groups.length > 0) {
      setModalItem(dish);
      return;
    }
    setCartItems(prev => {
      const existing = prev.find(p => p.item.id === dish.id && (!p.selectedModifiers || p.selectedModifiers.length === 0));
      if (existing) {
        return prev.map(p => p === existing ? { ...p, quantity: p.quantity + 1 } : p);
      }
      return [...prev, { item: dish, quantity: 1, selectedModifiers: [] }];
    });
    setIsCartOpen(true);
  };

  const totalItemCount = cartItems.reduce((acc, curr) => acc + curr.quantity, 0);
  const subtotalAmount = cartItems.reduce((acc, curr) => acc + (curr.item.price * curr.quantity), 0);

  return (
    <div className="min-h-screen bg-slate-50 pb-28">
      {/* Top Fulfillment Header Switcher */}
      <FulfillmentHeader 
        currentMode={fulfillmentMode} 
        onModeChange={(mode) => setFulfillmentMode(mode)} 
      />

      {/* Restaurant Hero Banner */}
      <div className="relative bg-slate-900 text-white">
        <div className="absolute inset-0 opacity-40 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80')" }} />
        <div className="relative max-w-5xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-2xl bg-white shadow-xl flex items-center p-2 overflow-hidden border-2 border-brand-pink">
              <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=200&q=80" alt="Al-Jazeera" className="w-full h-full object-cover rounded-xl" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-extrabold tracking-tight">Al-Jazeera Restaurant Islamabad</h1>
                <span className="bg-emerald-500/20 text-emerald-400 text-xs px-2.5 py-1 rounded-full font-semibold border border-emerald-500/30 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Verified
                </span>
              </div>
              <p className="text-slate-300 text-sm mt-1">Authentic Pakistani Karahi, BBQ & Traditional Tandoor</p>
              <div className="flex flex-wrap items-center gap-3 mt-3 text-xs text-slate-300">
                <span className="flex items-center gap-1 bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-md font-medium">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" /> 4.9 (1.2k+ reviews)
                </span>
                <span className="flex items-center gap-1 bg-slate-800/80 px-2.5 py-0.5 rounded-md">
                  <Clock className="w-4 h-4 text-brand-pink" /> 25-35 mins
                </span>
                <span className="flex items-center gap-1 bg-slate-800/80 px-2.5 py-0.5 rounded-md">
                  <MapPin className="w-4 h-4 text-brand-pink" /> F-7 Markaz, Islamabad
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Category Carousel */}
      <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex-1 overflow-x-hidden">
            <CategoryCarousel 
              categories={MOCK_MENU_CATEGORIES} 
              selectedCategoryId={selectedCategory} 
              onSelectCategory={(id) => setSelectedCategory(id)} 
            />
          </div>
        </div>
      </div>

      {/* Main Menu Grid */}
      <main className="max-w-5xl mx-auto px-4 py-8">
        {MOCK_MENU_CATEGORIES.map((cat) => {
          if (selectedCategory && selectedCategory !== "all" && selectedCategory !== cat.id) return null;
          return (
            <section key={cat.id} className="mb-12">
              <div className="flex items-baseline justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">{cat.name}</h2>
                  <p className="text-slate-500 font-medium text-sm">{cat.name_ur}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {cat.items.map((dish) => {
                  const hasModifiers = dish.modifier_groups && dish.modifier_groups.length > 0;
                  return (
                    <div 
                      key={dish.id} 
                      onClick={() => handleOpenCustomizer(dish)}
                      className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md border border-slate-100 flex flex-col justify-between cursor-pointer group transition-all"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h3 className="font-bold text-slate-900 group-hover:text-brand-pink transition-colors text-base">
                              {dish.name}
                            </h3>
                            {hasModifiers && (
                              <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-bold flex items-center gap-1">
                                <SlidersHorizontal className="w-2.5 h-2.5" /> Options
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-brand-pink font-semibold mt-0.5">{dish.name_ur}</p>
                          <p className="text-slate-600 text-xs mt-2 leading-relaxed">{dish.description}</p>
                        </div>
                        <div className="w-20 h-20 rounded-xl bg-slate-100 overflow-hidden relative shadow-inner">
                          <img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=300&q=80" alt={dish.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                          {dish.dietary_tags?.includes('spicy') && (
                            <span className="absolute bottom-1 right-1 bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded font-bold flex items-center gap-0.5 shadow">
                              <Flame className="w-3 h-3" />
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
                        <span className="text-base font-extrabold text-slate-900">Rs. {dish.price.toLocaleString()}</span>
                        <button 
                          onClick={(e) => handleQuickAdd(e, dish)} 
                          className="bg-brand-pink hover:bg-brand-dark text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-md flex items-center gap-1 active:scale-95 transition-all"
                        >
                          <Plus className="w-4 h-4" /> {hasModifiers ? "Customize" : "Add"}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </main>

      {/* Floating Cart Bar */}
      {totalItemCount > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 w-full max-w-md px-4">
          <button onClick={() => setIsCartOpen(true)} className="w-full bg-slate-900 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="bg-brand-pink text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">{totalItemCount}</span>
              <div className="text-left">
                <span className="block font-bold text-sm">View Cart & Checkout</span>
                <span className="text-xs text-slate-300 capitalize">{fulfillmentMode.replace('_', ' ')} Order</span>
              </div>
            </div>
            <span className="text-lg font-extrabold text-amber-300">Rs. {subtotalAmount.toLocaleString()}</span>
          </button>
        </div>
      )}

      {/* Interactive Item Customizer Modal */}
      <ItemModal
        item={modalItem}
        isOpen={!!modalItem}
        onClose={() => setModalItem(null)}
        onAddToCart={handleAddCustomizedToCart}
      />

      {/* Omni-Channel Checkout Drawer */}
      <StoreCartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        fulfillmentMode={fulfillmentMode}
        cartItems={cartItems}
        onUpdateQuantity={(index, newQty) => {
          if (newQty <= 0) {
            setCartItems(prev => prev.filter((_, i) => i !== index));
          } else {
            setCartItems(prev => prev.map((item, i) => i === index ? { ...item, quantity: newQty } : item));
          }
        }}
        onClearCart={() => setCartItems([])}
      />
    </div>
  );
}
