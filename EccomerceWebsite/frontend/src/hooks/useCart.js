// src/hooks/useCart.js

import { useState, useEffect } from 'react';

const useCart = () => {
  const [cartItems, setCartItems] = useState([]);
  const isAuthenticated = () => !!localStorage.getItem('token');

  // Load cart from localStorage on initial component mount
  useEffect(() => {
    try {
      if (isAuthenticated()) {
        const savedCart = JSON.parse(localStorage.getItem('cart') || '[]');
        setCartItems(savedCart);
      } else {
        setCartItems([]);
        localStorage.removeItem('cart');
      }
    } catch (error) {
      console.error("Failed to load cart from localStorage", error);
    }
  }, []);

  // Save cart to localStorage whenever the cartItems state changes
  useEffect(() => {
    try {
      if (isAuthenticated()) {
        localStorage.setItem('cart', JSON.stringify(cartItems));
      } else {
        localStorage.removeItem('cart');
      }
      window.dispatchEvent(new Event('cartUpdated'));
    } catch (error) {
      console.error("Failed to save cart to localStorage", error);
    }
  }, [cartItems]);

  // React to auth changes (e.g., login/logout in another tab or app state)
  useEffect(() => {
    const handleStorage = (e) => {
      if (e.key === 'token') {
        if (isAuthenticated()) {
          const savedCart = JSON.parse(localStorage.getItem('cart') || '[]');
          setCartItems(savedCart);
        } else {
          setCartItems([]);
        }
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const addItem = (itemToAdd) => {
    if (!isAuthenticated()) {
      // Block adding when not logged in
      return;
    }
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === itemToAdd.id);

      if (existingItem) {
        // If the item exists, increase its quantity
        return prevItems.map(item =>
          item.id === itemToAdd.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        // If it's a new item, add it to the cart with a quantity of 1
        return [...prevItems, { ...itemToAdd, quantity: 1 }];
      }
    });
  };

  const removeItem = (id) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity <= 0) {
      removeItem(id);
      return;
    }
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  return { cartItems, addItem, removeItem, updateQuantity, clearCart };
};

export default useCart;