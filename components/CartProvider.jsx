'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CartContext = createContext(null);
const STORAGE_KEY = 'shopeasy-cart';

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      if (Array.isArray(saved)) setCart(saved);
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }, [cart, ready]);

  const addToCart = (product) => setCart((old) => {
    const found = old.find((item) => item.id === product.id);
    return found
      ? old.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
      : [...old, { ...product, quantity: 1 }];
  });
  const updateQuantity = (id, quantity) => quantity <= 0
    ? setCart((old) => old.filter((item) => item.id !== id))
    : setCart((old) => old.map((item) => item.id === id ? { ...item, quantity } : item));
  const removeFromCart = (id) => setCart((old) => old.filter((item) => item.id !== id));
  const clearCart = () => setCart([]);
  const total = useMemo(() => cart.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0), [cart]);
  const itemCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

  return <CartContext.Provider value={{ cart, total, itemCount, ready, addToCart, updateQuantity, removeFromCart, clearCart }}>{children}</CartContext.Provider>;
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error('useCart must be used inside CartProvider');
  return value;
}
