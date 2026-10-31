"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useSyncExternalStore } from "react";
import api from "@/lib/axios";
import { useAuth } from "@/components/AuthContext";

const GUEST_STORAGE_KEY = "com-gia-dinh-cart";
const EMPTY_CART = [];
const CartContext = createContext(null);
let cartSnapshot = EMPTY_CART;
let cartReady = false;
let activeStorageKey = GUEST_STORAGE_KEY;
let activeCartUserId = null;
let cartSyncQueue = Promise.resolve();
const listeners = new Set();

function notify() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function saveCartSnapshot(items) {
  cartSnapshot = items;
  try {
    window.localStorage.setItem(activeStorageKey, JSON.stringify(items));
  } catch {
    // Keep the cart usable for this page session when storage is unavailable.
  }
  notify();
}

function fromApiItem(item) {
  const product = item?.product ?? item;
  return {
    ...product,
    id: Number(product.id),
    categoryId: Number(product.category_id ?? product.categoryId),
    brandId: Number(product.brand_id ?? product.brandId),
    priceBuy: Number(product.price_buy ?? product.priceBuy),
    priceSale: Number(product.price_sale ?? product.priceSale),
    isSale: Boolean(product.is_sale ?? product.isSale),
    qty: Number(item?.qty ?? product.cart_qty ?? product.qty),
  };
}

function persistCart(userId, items) {
  cartSyncQueue = cartSyncQueue.catch(() => {}).then(() => {
    if (activeCartUserId !== userId) return undefined;
    return api.put("/cart", {
      items: items.map((item) => ({ product_id: Number(item.id), qty: Number(item.qty) })),
    });
  });
  return cartSyncQueue;
}

export function CartProvider({ children }) {
  const { user, ready: authReady } = useAuth();
  const items = useSyncExternalStore(subscribe, () => cartSnapshot, () => EMPTY_CART);
  const ready = useSyncExternalStore(subscribe, () => cartReady, () => false);
  const syncEnabled = useRef(false);
  const previousUserId = useRef(null);
  const syncGeneration = useRef(0);

  useEffect(() => {
    if (cartReady) return;
    try {
      const stored = JSON.parse(window.localStorage.getItem(GUEST_STORAGE_KEY) || "[]");
      if (Array.isArray(stored)) {
        cartSnapshot = stored
          .filter((item) => item?.id && Number(item.qty) > 0)
          .map((item) => ({ ...item, qty: Number(item.qty) }));
      }
    } catch {
      try { window.localStorage.removeItem(GUEST_STORAGE_KEY); } catch { /* Storage can be disabled. */ }
    }
    cartReady = true;
    notify();
  }, []);

  useEffect(() => {
    if (!cartReady || !authReady) return;
    const generation = ++syncGeneration.current;

    if (user?.role === "customer") {
      const userId = Number(user.id);
      if (previousUserId.current === userId && syncEnabled.current) return;
      syncEnabled.current = false;
      const userStorageKey = `${GUEST_STORAGE_KEY}-${userId}`;
      activeCartUserId = userId;
      activeStorageKey = userStorageKey;

      try {
        const cachedItems = JSON.parse(window.localStorage.getItem(userStorageKey) || "[]");
        saveCartSnapshot(Array.isArray(cachedItems)
          ? cachedItems.filter((item) => item?.id && Number(item.qty) > 0).map((item) => ({ ...item, qty: Number(item.qty) }))
          : []);
      } catch {
        saveCartSnapshot([]);
      }
      window.localStorage.removeItem(GUEST_STORAGE_KEY);

      api.get("/cart")
        .then(({ data }) => {
          if (syncGeneration.current !== generation || activeCartUserId !== userId) return;
          const remoteItems = (data.data ?? []).map(fromApiItem);
          saveCartSnapshot(remoteItems);
          previousUserId.current = userId;
          syncEnabled.current = true;
        })
        .catch(() => {
          if (syncGeneration.current === generation && activeCartUserId === userId) {
            previousUserId.current = userId;
            syncEnabled.current = true;
          }
        })
        .finally(() => {
          if (syncGeneration.current === generation && activeCartUserId === userId) {
            previousUserId.current = userId;
            syncEnabled.current = true;
            notify();
          }
        });
      return;
    }

    const wasCustomerCart = activeCartUserId !== null || previousUserId.current !== null;
    activeCartUserId = null;
    syncEnabled.current = false;
    if (wasCustomerCart) {
      activeStorageKey = GUEST_STORAGE_KEY;
      saveCartSnapshot([]);
      previousUserId.current = null;
    } else {
      activeStorageKey = GUEST_STORAGE_KEY;
    }
  }, [user, authReady, ready]);

  useEffect(() => {
    const userId = Number(user?.id);
    if (!syncEnabled.current || user?.role !== "customer" || activeCartUserId !== userId) return;
    const timeoutId = window.setTimeout(() => {
      persistCart(userId, items).catch(() => {});
    }, 300);
    return () => window.clearTimeout(timeoutId);
  }, [items, user]);

  const add = useCallback((product, qty = 1) => {
    const id = Number(product?.id);
    const amount = Math.max(1, Number(qty) || 1);
    if (!id) return;
    const existing = cartSnapshot.find((item) => Number(item.id) === id);
    saveCartSnapshot(existing
      ? cartSnapshot.map((item) => Number(item.id) === id ? { ...item, ...product, qty: Number(item.qty) + amount } : item)
      : [...cartSnapshot, { ...product, id, qty: amount }]);
  }, []);
  const setQty = useCallback((id, qty) => saveCartSnapshot(cartSnapshot.map((item) => Number(item.id) === Number(id) ? { ...item, qty: Math.max(1, Number(qty) || 1) } : item)), []);
  const remove = useCallback((id) => saveCartSnapshot(cartSnapshot.filter((item) => Number(item.id) !== Number(id))), []);
  const clear = useCallback(() => saveCartSnapshot([]), []);
  const count = items.reduce((sum, item) => sum + item.qty, 0);
  const value = useMemo(() => ({ items, count, ready, add, setQty, remove, clear }), [items, count, ready, add, setQty, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext) ?? { items: [], count: 0, ready: false, add: () => {}, setQty: () => {}, remove: () => {}, clear: () => {} };
