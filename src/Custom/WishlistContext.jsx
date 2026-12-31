import React, { createContext, useContext, useEffect, useState } from "react";

const WishlistContext = createContext(null);
const STORAGE_KEY = "wishlist";


const toNumber = (value) =>
  Number(String(value ?? "").replace(/[^0-9.]/g, "")) || 0;

const loadWishlist = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
};

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState(loadWishlist);

 
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(wishlist));
  }, [wishlist]);

  const isWishlisted = (id) => wishlist.some((item) => item.id === id);

  const removeFromWishlist = (ids) => {
    const list = [].concat(ids);
    setWishlist((prev) => prev.filter((item) => !list.includes(item.id)));
  };

  
  const toggleWishlist = (product) => {
    const item = {
      ...product,
      name: product.name ?? product.title,
      description: product.description ?? product.desc,
      price: toNumber(product.price),
      oldPrice: toNumber(product.oldPrice),
    };

    setWishlist((prev) =>
      prev.some((p) => p.id === item.id)
        ? prev.filter((p) => p.id !== item.id)
        : [item, ...prev]
    );
  };

  return (
    <WishlistContext.Provider
      value={{ wishlist, isWishlisted, toggleWishlist, removeFromWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => useContext(WishlistContext);