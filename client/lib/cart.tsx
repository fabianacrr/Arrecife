import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type CartItem = { productId: string; name: string; price: number; image: string; quantity: number };
type CartContextValue = { items: CartItem[]; count: number; subtotal: number; addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void; updateQuantity: (productId: string, quantity: number) => void; removeItem: (productId: string) => void; clear: () => void };
const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "arrecife-cart";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]") as CartItem[]; } catch { return []; }
  });
  useEffect(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(items)), [items]);
  const value = useMemo(() => ({
    items,
    count: items.reduce((sum, item) => sum + item.quantity, 0),
    subtotal: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    addItem: (item: Omit<CartItem, "quantity">, quantity = 1) => setItems(current => { const found = current.find(x => x.productId === item.productId); return found ? current.map(x => x.productId === item.productId ? { ...x, quantity: x.quantity + quantity } : x) : [...current, { ...item, quantity }]; }),
    updateQuantity: (productId: string, quantity: number) => setItems(current => quantity > 0 ? current.map(x => x.productId === productId ? { ...x, quantity } : x) : current.filter(x => x.productId !== productId)),
    removeItem: (productId: string) => setItems(current => current.filter(x => x.productId !== productId)),
    clear: () => setItems([]),
  }), [items]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export function useCart() { const value = useContext(CartContext); if (!value) throw new Error("useCart must be used within CartProvider"); return value; }
