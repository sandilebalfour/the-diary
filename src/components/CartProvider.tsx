"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type CartItem = { id: string; name: string; price: number; image_url?: string; size: string; qty: number; brand?: string; };

type CartCtx = {
  cart: CartItem[];
  cartCount: number;
  cartTotal: number;
  cartOpen: boolean;
  setCartOpen: (v: boolean) => void;
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string, size: string) => void;
  updateQty: (id: string, size: string, qty: number) => void;
  clearCart: () => void;
};

const Ctx = createContext<CartCtx | null>(null);
export const useCart = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be inside CartProvider");
  return c;
};

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    try { const saved = localStorage.getItem("diary_cart"); if (saved) setCart(JSON.parse(saved)); } catch {}
  }, []);
  useEffect(() => { localStorage.setItem("diary_cart", JSON.stringify(cart)); }, [cart]);

  const addToCart = (item: CartItem) => {
    setCart((prev) => {
      const found = prev.find((p) => p.id === item.id && p.size === item.size);
      if (found) return prev.map((p) => (p.id === item.id && p.size === item.size ? { ...p, qty: p.qty + item.qty } : p));
      return [...prev, item];
    });
    setCartOpen(true);
  };
  const removeFromCart = (id: string, size: string) => setCart((prev) => prev.filter((p) => !(p.id === id && p.size === size)));
  const updateQty = (id: string, size: string, qty: number) => {
    if (qty <= 0) { removeFromCart(id, size); return; }
    setCart((prev) => prev.map((p) => (p.id === id && p.size === size ? { ...p, qty } : p)));
  };
  const clearCart = () => setCart([]);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  return <Ctx.Provider value={{ cart, cartCount, cartTotal, cartOpen, setCartOpen, addToCart, removeFromCart, updateQty, clearCart }}>{children}</Ctx.Provider>;
}