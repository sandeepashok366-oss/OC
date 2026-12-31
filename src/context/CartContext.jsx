import React, { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "cart";

// "₹1,336" ya 1336, dono ko number bana deta hai
const toNumber = (value) =>
  Number(String(value ?? "").replace(/[^0-9.]/g, "")) || 0;

// Page refresh ke baad purana cart wapas lao
const loadCart = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    return saved.map((item) => ({
      ...item,
      quantity: item.quantity || 1,
      selected: item.selected !== false,
    }));
  } catch {
    return [];
  }
};

export function CartProvider({ children }) {
  const [cart, setCart] = useState(loadCart);

  // Cart badalte hi save karo
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  // Product add karo; pehle se hai to quantity +1
  const addToCart = (product) => {
    setCart((prev) => {
      if (prev.some((item) => item.id === product.id)) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      
      const price = toNumber(product.price ?? product.salePrice);
     const newItem = {
  id: product.id,
  name: product.name ?? product.title,
  description: product.description ?? product.brand ?? "",

  image:
    product.image ||
    product.imageUrl ||
    product.thumbnail ||
    (Array.isArray(product.images) ? product.images[0] : "") ||
    "",

  price,
  oldPrice: toNumber(product.oldPrice ?? product.originalPrice) || price,
  stock: "In Stock",
  quantity: 1,
  selected: true,
};
      return [...prev, newItem];
    });
  };

  // Quantity seedha set karo; 0 ho to item hata do
  const setQuantity = (id, quantity) => {
    setCart((prev) =>
      quantity <= 0
        ? prev.filter((item) => item.id !== id)
        : prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  // Ek id ya ids ki list, dono chalti hain
  const removeFromCart = (ids) => {
    const list = [].concat(ids);
    setCart((prev) => prev.filter((item) => !list.includes(item.id)));
  };

  const getQuantity = (id) =>
    cart.find((item) => item.id === id)?.quantity || 0;

  return (
    <CartContext.Provider
      value={{ cart, setCart, addToCart, setQuantity, removeFromCart, getQuantity }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCartContext = () => useContext(CartContext);