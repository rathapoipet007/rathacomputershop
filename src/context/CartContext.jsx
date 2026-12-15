import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { PRODUCTS } from '../data/products';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  const showToast = (message) => {
    setToast({ message, id: Date.now() });
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setToast(null), 2600);
  };

  const addItem = (productId, qty = 1) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    setCart((prev) => {
      const existing = prev.find((item) => item.id === productId);
      if (existing) {
        return prev.map((item) =>
          item.id === productId
            ? { ...item, qty: Math.min(item.qty + qty, product.stock) }
            : item
        );
      }
      return [...prev, { id: productId, qty: Math.min(qty, product.stock) }];
    });
    showToast(`បានបន្ថែម “${product.name}” ទៅកន្ត្រក`);
  };

  const updateQty = (productId, qty) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((item) => item.id !== productId));
      return;
    }
    const product = PRODUCTS.find((p) => p.id === productId);
    const max = product ? product.stock : qty;
    setCart((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, qty: Math.min(qty, max) } : item
      )
    );
  };

  const removeItem = (productId) =>
    setCart((prev) => prev.filter((item) => item.id !== productId));

  const clearCart = () => setCart([]);
  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);

  const items = useMemo(
    () =>
      cart
        .map((entry) => ({
          ...entry,
          product: PRODUCTS.find((p) => p.id === entry.id),
        }))
        .filter((entry) => entry.product),
    [cart]
  );

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.qty, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.qty * item.product.price, 0),
    [items]
  );

  const value = {
    items,
    totalItems,
    subtotal,
    isOpen,
    toast,
    addItem,
    updateQty,
    removeItem,
    clearCart,
    openCart,
    closeCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
}
