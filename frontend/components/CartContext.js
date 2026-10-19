"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore } from "react";

const STORAGE_KEY = "com-gia-dinh-cart";
const EMPTY_CART = [];
const CartContext = createContext(null);
let cartSnapshot = EMPTY_CART;
let cartReady = false;
const listeners = new Set();

function notify() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function setCartSnapshot(items) {
  cartSnapshot = items;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Cart remains usable for this page session when storage is unavailable.
  }
  notify();
}

export function CartProvider({ children }) {
  const items = useSyncExternalStore(subscribe, () => cartSnapshot, () => EMPTY_CART);
  const ready = useSyncExternalStore(subscribe, () => cartReady, () => false);

  useEffect(() => {
    if (cartReady) return;
    try {
      const stored = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "[]");
      if (Array.isArray(stored)) cartSnapshot = stored.filter((item) => item?.id && Number(item.qty) > 0).map((item) => ({ ...item, qty: Number(item.qty) }));
    } catch {
      try { window.localStorage.removeItem(STORAGE_KEY); } catch { /* Storage can be disabled. */ }
    }
    cartReady = true;
    notify();
  }, []);

  const add = useCallback((product, qty = 1) => {
    const id = Number(product?.id);
    const amount = Math.max(1, Number(qty) || 1);
    if (!id) return;
    const existing = cartSnapshot.find((item) => Number(item.id) === id);
    setCartSnapshot(existing
      ? cartSnapshot.map((item) => Number(item.id) === id ? { ...item, ...product, qty: Number(item.qty) + amount } : item)
      : [...cartSnapshot, { ...product, id, qty: amount }]);
  }, []);
  const setQty = useCallback((id, qty) => setCartSnapshot(cartSnapshot.map((item) => Number(item.id) === Number(id) ? { ...item, qty: Math.max(1, Number(qty) || 1) } : item)), []);
  const remove = useCallback((id) => setCartSnapshot(cartSnapshot.filter((item) => Number(item.id) !== Number(id))), []);
  const clear = useCallback(() => setCartSnapshot([]), []);
  const count = items.reduce((sum, item) => sum + item.qty, 0);
  const value = useMemo(() => ({ items, count, ready, add, setQty, remove, clear }), [items, count, ready, add, setQty, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext) ?? { items: [], count: 0, ready: false, add: () => {}, setQty: () => {}, remove: () => {}, clear: () => {} };
