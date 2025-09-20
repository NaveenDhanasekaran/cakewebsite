import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, Product } from '../types';
import { toast } from 'react-hot-toast';

interface CartContextType {
  items: CartItem[];
  addItem: (product: Product, customizations: CartItem['customizations']) => void;
  removeItem: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
  getSubtotal: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('sweetcraft_cart');
    if (savedCart) {
      try {
        setItems(JSON.parse(savedCart));
      } catch (error) {
        console.error('Error loading cart from localStorage:', error);
      }
    }
  }, []);

  // Save cart to localStorage whenever items change
  useEffect(() => {
    localStorage.setItem('sweetcraft_cart', JSON.stringify(items));
  }, [items]);

  const addItem = (product: Product, customizations: CartItem['customizations']) => {
    setItems(currentItems => {
      const existingItemIndex = currentItems.findIndex(
        item => item.product_id === product.id && 
        JSON.stringify(item.customizations) === JSON.stringify(customizations)
      );

      if (existingItemIndex > -1) {
        // Update quantity of existing item
        const updatedItems = [...currentItems];
        updatedItems[existingItemIndex].quantity += 1;
        return updatedItems;
      } else {
        // Add new item
        const price = calculateItemPrice(product, customizations);
        const newItem: CartItem = {
          product_id: product.id,
          product,
          variant: customizations.size || 'Standard',
          quantity: 1,
          customizations,
          price
        };
        return [...currentItems, newItem];
      }
    });

    toast.success('Added to cart!', {
      duration: 2000,
      position: 'bottom-right',
    });

    // Log analytics event
    logAnalyticsEvent('add_to_cart', {
      product_id: product.id,
      product_title: product.title,
      customizations
    });
  };

  const removeItem = (productId: number) => {
    setItems(currentItems => currentItems.filter(item => item.product_id !== productId));
    toast.success('Removed from cart', {
      duration: 2000,
      position: 'bottom-right',
    });
  };

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId);
      return;
    }

    setItems(currentItems =>
      currentItems.map(item =>
        item.product_id === productId
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
    toast.success('Cart cleared', {
      duration: 2000,
      position: 'bottom-right',
    });
  };

  const getTotalItems = () => {
    return items.reduce((total, item) => total + item.quantity, 0);
  };

  const getTotalPrice = () => {
    const subtotal = getSubtotal();
    const deliveryFee = subtotal > 500 ? 0 : 50; // Free delivery above ₹500
    return subtotal + deliveryFee;
  };

  const getSubtotal = () => {
    return items.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  return (
    <CartContext.Provider value={{
      items,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      getTotalItems,
      getTotalPrice,
      getSubtotal
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

// Helper function to calculate item price based on customizations
function calculateItemPrice(product: Product, customizations: CartItem['customizations']): number {
  let basePrice = product.price_base;
  
  // Add size price if selected
  if (customizations.size && product.metadata.weight_options) {
    const sizeOption = product.metadata.weight_options.find(opt => opt.label === customizations.size);
    if (sizeOption) {
      basePrice += sizeOption.price;
    }
  }
  
  // Add addons price
  if (customizations.addons) {
    const addonsPrice = customizations.addons.reduce((total, addon) => total + addon.price, 0);
    basePrice += addonsPrice;
  }
  
  return basePrice;
}

// Helper function to log analytics events
function logAnalyticsEvent(type: string, meta: Record<string, any>) {
  try {
    fetch('/api/analytics/event', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        type,
        meta,
        session_token: generateSessionToken(),
        page_url: window.location.href
      })
    });
  } catch (error) {
    console.error('Error logging analytics event:', error);
  }
}

function generateSessionToken(): string {
  let token = sessionStorage.getItem('sweetcraft_session');
  if (!token) {
    token = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    sessionStorage.setItem('sweetcraft_session', token);
  }
  return token;
}