// src/hooks/CartContext.jsx
import React, { createContext, useContext } from 'react';
import useCart from './useCart.js';  // ✅ include .js extension

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const cart = useCart();
  return (
    <CartContext.Provider value={cart}>
      {children}
    </CartContext.Provider>
  );
};

export const useCartContext = () => useContext(CartContext);
