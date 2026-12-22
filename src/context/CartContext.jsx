import React, { createContext, useContext, useReducer, useEffect, useMemo, useCallback } from 'react';

import { LOCAL_PRODUCTS } from '../services/api.js';

const CartContext = createContext(null);
const refreshImages = items => items.map(item => {
  const current = LOCAL_PRODUCTS.find(product => product.id === item.product?.id);
  return current ? { ...item, product: { ...item.product, thumbnail: current.thumbnail } } : item;
});

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existing = state.items.find((i) => i.product.id === action.payload.id);
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.product.id === action.payload.id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        };
      }
      return {
        ...state,
        items: [...state.items, { product: action.payload, quantity: 1 }],
      };
    }

    case 'REMOVE_FROM_CART':
      return {
        ...state,
        items: state.items.filter((i) => i.product.id !== action.payload),
      };

    case 'UPDATE_QUANTITY': {
      const { id, quantity } = action.payload;
      if (quantity <= 0) {
        return { ...state, items: state.items.filter((i) => i.product.id !== id) };
      }
      return {
        ...state,
        items: state.items.map((i) => (i.product.id === id ? { ...i, quantity } : i)),
      };
    }

    case 'CLEAR_CART':
      return { ...state, items: [] };

    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] }, (init) => {
    try {
      const saved = localStorage.getItem('cinema_cart');
      if (saved && !localStorage.getItem('cinema_cart_thematic_v1')) {
        const clean = JSON.parse(saved).filter(item => !String(item.product?.id).startsWith('api-'));
        localStorage.setItem('cinema_cart', JSON.stringify(clean));
        localStorage.setItem('cinema_cart_thematic_v1', '1');
        return { items: refreshImages(clean) };
      }
      return saved ? { items: refreshImages(JSON.parse(saved)) } : init;
    } catch {
      return init;
    }
  });

  useEffect(() => {
    localStorage.setItem('cinema_cart', JSON.stringify(state.items));
  }, [state.items]);

  const addToCart = useCallback((product) => dispatch({ type: 'ADD_TO_CART', payload: product }), []);
  const removeFromCart = useCallback((id) => dispatch({ type: 'REMOVE_FROM_CART', payload: id }), []);
  const updateQuantity = useCallback(
    (id, quantity) => dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } }),
    []
  );
  const clearCart = useCallback(() => dispatch({ type: 'CLEAR_CART' }), []);

  const totalCount = useMemo(
    () => state.items.reduce((sum, item) => sum + item.quantity, 0),
    [state.items]
  );

  const totalPrice = useMemo(
    () => state.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [state.items]
  );

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalCount,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart должен использоваться внутри CartProvider');
  return ctx;
}