import { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";
import { DECORATION_OPTIONS, getDecoration } from "../data/decorationOptions";

/* ═══════════════════════════════════════════════════════════════════
 * Decoration shortlist "cart".
 *  * Stores decoration IDs only — names, images and prices always
 *    resolve from the live catalogue, so the cart can never show
 *    stale or fake data.
 *  * Backed by localStorage (works for signed-out guests, same
 *    pattern as the existing bookmarks).
 *  * No checkout fiction: the cart is a shortlist that leads into
 *    the real decoration booking flow.
 * ═══════════════════════════════════════════════════════════════════ */

const STORAGE_KEY = "happen.decorationCart.v1";

const CartContext = createContext(null);

function readStoredIds() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // Drop ids that no longer exist in the catalogue.
    return parsed.filter((id) => DECORATION_OPTIONS.some((o) => o.id === id));
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [ids, setIds] = useState(readStoredIds);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch {
      // Storage full/blocked — cart still works for this session.
    }
  }, [ids]);

  const addItem = useCallback((option) => {
    if (!option?.id) return;
    setIds((prev) => (prev.includes(option.id) ? prev : [...prev, option.id]));
  }, []);

  const removeItem = useCallback((id) => {
    setIds((prev) => prev.filter((x) => x !== id));
  }, []);

  const toggleItem = useCallback((option) => {
    if (!option?.id) return;
    setIds((prev) =>
      prev.includes(option.id) ? prev.filter((x) => x !== option.id) : [...prev, option.id]
    );
  }, []);

  const clear = useCallback(() => setIds([]), []);

  const value = useMemo(() => {
    const items = ids.map((id) => getDecoration(id)).filter(Boolean);
    return {
      items,
      count: items.length,
      has: (id) => ids.includes(id),
      addItem,
      removeItem,
      toggleItem,
      clear
    };
  }, [ids, addItem, removeItem, toggleItem, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside a CartProvider.");
  return ctx;
}
