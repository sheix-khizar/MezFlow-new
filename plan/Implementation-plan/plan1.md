# MezFlow Omni-Channel Unified Platform & High-Speed POS Implementation Plan (`plan1.md`)

## 📌 Executive Overview

This implementation plan details the transformation of **MezFlow** from an internal dine-in restaurant system into an **All-in-One Unified Restaurant Operating System & Foodpanda Competitor**.

By integrating **Pre-Booked Dine-In**, **Direct Home Delivery (Zero Commission)**, **Takeaway Pickup**, **Walk-In QR Table Ordering**, and a **KFC/McDonald's-Style High-Speed Counter POS**, MezFlow eliminates the need for restaurants to run multiple fragmented systems or pay 25–35% commission to aggregators.

---

## 🏗 Core Pipeline Architecture: 5 Fulfillment Streams, 1 Engine

```
                               ┌──────────────────────────────────────────────┐
                               │       MEZFLOW OMNI-CHANNEL PIPELINE          │
                               └──────────────────────┬───────────────────────┘
                                                      │
         ┌──────────────────────┬─────────────────────┼──────────────────────┬──────────────────────┐
         ▼                      ▼                     ▼                      ▼                      ▼
 1. Pre-Book & Dine-In  2. Direct Delivery      3. Takeaway Pickup     4. Walk-in QR Ordering  5. Counter POS & Kiosk
 (Table + Food Reserved (Foodpanda competitor:  (Order ahead, pick up  (Diner arrives at table, (KFC/McDonald's
 ahead for e.g. 7:30PM) Address, Rider fee)    without waiting)        scans QR, live cart)     Cashier & Kiosk)
```

---

## 🧩 Comprehensive Phase-by-Phase Roadmap

### Phase 1 — Core Schema & Fulfillment Engine Expansion
*Expand backend database models and data structures to support multi-fulfillment channels, pre-booking time slots, and multi-mode payment options.*

1. **Order Channel & Status Extensions (`backend/app/models/order.py`):**
   * Add `fulfillment_type`: `DINE_IN_WALKIN`, `DINE_IN_PREBOOK`, `TAKEAWAY`, `DELIVERY`, `COUNTER_POS`, `KIOSK`.
   * Add `scheduled_time` (DateTime) for pre-booked table orders and scheduled takeaway pickups.
2. **Delivery & Customer Address Model (`backend/app/models/delivery.py`):**
   * Fields: `order_id`, `recipient_name`, `phone_number`, `delivery_address`, `latitude`, `longitude`, `delivery_fee`, `courier_partner` (e.g., Bykea/Yango/Trax), `tracking_url`, `courier_status`.
3. **Table Pre-Booking Engine (`backend/app/models/reservation.py`):**
   * Model table reservations tied to pre-ordered dishes (`reservation_time`, `party_size`, `table_id`, `deposit_amount`, `status`).
4. **Universal Multi-Payment Transaction Engine (`backend/app/models/payment.py`):**
   * Support `payment_mode`: `CASH`, `CARD_SWIPE`, `ONLINE_GATEWAY` (Safepay/Stripe), `MOBILE_WALLET` (JazzCash/EasyPaisa), `SPLIT_PAYMENT`.
   * Track `payment_status`: `PENDING`, `AUTHORIZED`, `COMPLETED`, `REFUNDED`.

---

### Phase 2 — Customer Web Portal & Multi-Pipeline Order Flow
*Build the public consumer interface allowing diners to choose between Dining vs. Ordering/Delivery.*

1. **Unified Restaurant Landing Page (`/store/[restaurant_slug]`):**
   * Display restaurant menu, deals, combos, and branch selector (e.g., Al Jazeera Islamabad).
   * **Branching Selector Modal:**
     * **Option 1: Dining**
       * *Sub-Option A (Walk-in):* Scan table QR code to join shared live cart (existing core).
       * *Sub-Option B (Pre-Book):* Reserve table (e.g., Table 5 at 7:30 PM) + Pre-order food (e.g., Full Chicken Karahi).
     * **Option 2: Ordering**
       * *Sub-Option A (Delivery):* Input address, calculate delivery radius fee, route rider.
       * *Sub-Option B (Takeaway):* Pick up at counter without waiting.
2. **Online Payment Gateway Integration:**
   * Integrate Safepay / Stripe payment sheets for instant advance checkout.
   * Allow flexible payment choice: **Pay Now Online** vs. **Pay at Counter/Table upon Arrival**.
3. **Live Order & Courier Tracking Page (`/orders/[order_id]/track`):**
   * Real-time WebSocket timeline for Pre-Booked Dine-In arrival timers, Takeaway readiness, and Delivery rider live map tracking.

---

### Phase 3 — Automated 3rd-Party Delivery Rider Dispatch
*Compete directly with Foodpanda by providing delivery logistics without hiring thousands of riders.*

1. **Delivery Rider API Integration:**
   * Integrate on-demand delivery fleet APIs (**Bykea API**, **Yango Delivery API**, **Trax** for Pakistan; **DoorDash Drive / Uber Direct** for international).
2. **Automated Order Dispatch:**
   * When a delivery order is placed, MezFlow requests a rider automatically via API.
   * Flat delivery fee calculated based on distance and passed transparently to the diner or absorbed by the restaurant.
3. **Zero-Commission Value Proposition:**
   * Restaurants pay a flat delivery rider fee (e.g., Rs. 150) instead of giving 30% of the entire bill to Foodpanda.


---

### Phase 4 — KFC / McDonald's Style High-Speed Counter POS & Kiosk
*Provide lightning-fast counter ordering and self-checkout for high-volume fast-casual operations.*

1. **Touchscreen Counter POS Interface (`/pos`):**
   * Optimized touch grid UI for cashiers to take orders in under 10 seconds.
   * One-tap combo assembly, modifier selection, and quick tender calculation (`Amount Tendered` $\rightarrow$ `Change Due`).
   * Support ESC/POS thermal receipt printers via Web Serial API or local print agent.
2. **Self-Service Kiosk Portal (`/kiosk`):**
   * Full-screen self-ordering kiosk for walk-in customers to order, customize, and pay via QR/Card without waiter assistance.

---

### Phase 5 — Unified Kitchen Display System (KDS 2.0)
*Consolidate all ordering streams into a single kitchen management screen.*

1. **Color-Coded Multi-Stream Order Queue:**
   * **Yellow Ticket:** Walk-in Dine-In (Table 4)
   * **Purple Ticket:** Pre-Booked Dine-In (Table 5 — Reserved for 7:30 PM)
   * **Blue Ticket:** Takeaway Pickup (#102)
   * **Green Ticket:** Direct Delivery (Rider Dispatched)
2. **Prep Timers & Station Filters:**
   * Automatic prep duration counters and delayed preparation alerts across Grill, Fry, Hot Kitchen, and Bar stations.

---

### Phase 6 — Analytics, Data Ownership & Customer Re-Engagement (CRM)
*Empower restaurant owners with full customer data ownership and marketing tools.*

1. **Unified Channel Analytics:**
   * Revenue dashboard comparing Dine-In vs. Delivery vs. Takeaway.
   * Savings calculator showing total commission saved versus Foodpanda.
2. **Automated WhatsApp / SMS Marketing:**
   * Retain 100% of diner contacts and automatically re-engage inactive customers with targeted direct discounts.

---

## 📊 Summary Comparison: MezFlow vs. Foodpanda vs. Traditional POS

| Feature | Foodpanda | Traditional POS (KFC/McD style) | **MezFlow Unified (New)** |
| :--- | :--- | :--- | :--- |
| **Delivery Commission** | 25% – 35% per order | N/A (no delivery) | **0% Commission** (Flat rider fee) |
| **Pre-Book Dine-In + Food** | ❌ Not supported | ❌ Not supported | **✅ Full Table + Dish Pre-booking** |
| **Walk-in Table QR & Shared Cart** | ❌ Not supported | ❌ Not supported | **✅ Live WebSocket Group Cart** |
| **High-Speed Counter POS** | ❌ Not supported | ✅ Supported | **✅ Built-in Touch POS & Kiosk** |
| **Customer Data Ownership** | ❌ Foodpanda hides data | ⚠️ Basic POS data | **✅ 100% Restaurant Data Ownership** |

