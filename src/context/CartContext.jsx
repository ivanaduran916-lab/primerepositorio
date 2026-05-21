import React, { createContext, useState, useContext } from "react";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [cartCount, setCartCount] = useState(0);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    setCartCount((prev) => prev + 1);
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => {
      const item = prevCart.find((item) => item.id === productId);
      if (!item) return prevCart;
      
      const delta = item.quantity;
      
      if (item.quantity > 1) {
        const newCart = prevCart.map((it) =>
          it.id === productId
            ? { ...it, quantity: it.quantity - 1 }
            : it
        );
        setCartCount((prev) => prev - 1);
        return newCart;
      } else {
        setCartCount((prev) => prev - delta);
        return prevCart.filter((it) => it.id !== productId);
      }
    });
  };

  const clearCart = () => {
    setCart([]);
    setCartCount(0);
  };

  const getTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount,
        addToCart,
        removeFromCart,
        clearCart,
        getTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
