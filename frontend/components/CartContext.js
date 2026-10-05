"use client";
import { createContext, useContext, useState } from "react";

const CartContext = createContext({ count: 0, add: () => {} });

export function CartProvider({ children }) {
  const [count, setCount] = useState(3); // số món mẫu trong giỏ
  const add = (n = 1) => setCount((c) => c + n);
  return <CartContext.Provider value={{ count, add }}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
