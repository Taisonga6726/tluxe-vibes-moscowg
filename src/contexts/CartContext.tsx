import React, { createContext, useContext, useState, useCallback } from 'react';
import type { Tables } from '@/integrations/supabase/types';

type Service = Tables<'services'>;

interface CartItem {
  service: Service;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addItem: (service: Service) => void;
  removeItem: (serviceId: string) => void;
  clearCart: () => void;
  totalPrice: number;
  totalItems: number;
  allBenefits: string[];
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = useCallback((service: Service) => {
    setItems(prev => {
      const existing = prev.find(i => i.service.id === service.id);
      if (existing) return prev;
      return [...prev, { service, quantity: 1 }];
    });
  }, []);

  const removeItem = useCallback((serviceId: string) => {
    setItems(prev => prev.filter(i => i.service.id !== serviceId));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const totalPrice = items.reduce((sum, i) => sum + i.service.price * i.quantity, 0);
  const totalItems = items.length;
  const allBenefits = [...new Set(items.flatMap(i => i.service.benefits))];

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, clearCart, totalPrice, totalItems, allBenefits }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};
