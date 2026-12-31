import { createContext, createElement, useContext, useEffect, useState } from "react";

const COUPON_CODE = "DEMO10";
const COUPON_RATE = 0.1;
const FREE_SHIPPING_LIMIT = 999;
const SHIPPING_FEE = 99;
const STORAGE_KEY = "cart";

const CartContext = createContext(null);


const toNumber = (value) =>
  Number(String(value ?? "").replace(/[^0-9.]/g, "")) || 0;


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
  const state = useState(loadCart);
  const [products] = state;

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  }, [products]);

  return createElement(CartContext.Provider, { value: state }, children);
}

function useCart() {
  const [products, setProducts] = useContext(CartContext);
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(null); 

  // Derived values 
  const selectedProducts = products.filter((p) => p.selected);
  const allSelected =
    products.length > 0 && products.every((p) => p.selected);

  const subtotal = selectedProducts.reduce(
    (total, p) => total + p.price * p.quantity,
    0
  );
  // Cart 
const cartCount = products.reduce(
  (total, product) => total + product.quantity,
  0
);
  const totalOldPrice = selectedProducts.reduce(
    (total, p) => total + p.oldPrice * p.quantity,
    0
  );
  const savings = totalOldPrice - subtotal;
  const couponDiscount = couponApplied
    ? Math.round(subtotal * COUPON_RATE)
    : 0;
  const shipping =
    subtotal === 0 || subtotal >= FREE_SHIPPING_LIMIT ? 0 : SHIPPING_FEE;
  const totalAmount = subtotal - couponDiscount + shipping;

  const resetCoupon = () => {
    setCouponApplied(false);
    setMessage("");
  };

  /* ---------- Add to Cart ---------- */

  // Product add 
  const addToCart = (product) => {
    setProducts((prev) => {
      if (prev.some((p) => p.id === product.id)) {
        return prev.map((p) =>
          p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p
        );
      }

    
      const price = toNumber(product.price ?? product.salePrice);
      return [
        ...prev,
        {
          id: product.id,
          name: product.name ?? product.title,
          description: product.description ?? product.brand ?? "",
          image: product.image,
          price,
          oldPrice:
            toNumber(product.oldPrice ?? product.originalPrice) || price,
          stock: "In Stock",
          quantity: 1,
          selected: true,
        },
      ];
    });
  };

  const getQuantity = (id) =>
    products.find((p) => p.id === id)?.quantity || 0;

  // Quantity
  const setQuantity = (id, quantity) => {
    setProducts((prev) =>
      quantity <= 0
        ? prev.filter((p) => p.id !== id)
        : prev.map((p) => (p.id === id ? { ...p, quantity } : p))
    );
  };

  /* ---------- Cart page ---------- */

  const updateQuantity = (id, change) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, quantity: Math.max(1, p.quantity + change) }
          : p
      )
    );
  };

  const toggleProduct = (id) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, selected: !p.selected } : p))
    );
    resetCoupon();
  };

  const selectAll = () => {
    setProducts((prev) =>
      prev.map((p) => ({ ...p, selected: !allSelected }))
    );
    resetCoupon();
  };

  const removeProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    resetCoupon();
  };

  const removeSelected = () => {
    setProducts((prev) => prev.filter((p) => !p.selected));
    resetCoupon();
  };

  /* ---------- Delete popup ---------- */

  const askRemove = (product) =>
    setPending({
      id: product.id,
      message: `Do you want to remove ${product.name} from My Cart?`,
    });

  const askRemoveSelected = () =>
    setPending({
      id: null,
      message: `Do you want to remove ${selectedProducts.length} selected item(s) from My Cart?`,
    });

  const cancelRemove = () => setPending(null);

  const confirmRemove = () => {
    if (pending.id === null) removeSelected();
    else removeProduct(pending.id);
    setPending(null);
  };

  const applyCoupon = () => {
    if (subtotal === 0) {
      setMessage("Please select a product first.");
      return;
    }

    const isValid = coupon.trim().toUpperCase() === COUPON_CODE;
    setCouponApplied(isValid);
    setMessage(
      isValid ? "Coupon applied successfully!" : "Invalid coupon code!"
    );
  };

  return {
    products,
    cartCount,
    selectedProducts,
    allSelected,
    subtotal,
    savings,
    couponDiscount,
    shipping,
    totalAmount,
    coupon,
    setCoupon,
    couponApplied,
    message,
    addToCart,
    getQuantity,
    setQuantity,
    updateQuantity,
    toggleProduct,
    selectAll,
    removeProduct,
    removeSelected,
    pending,
    askRemove,
    askRemoveSelected,
    cancelRemove,
    confirmRemove,
    applyCoupon,

  };
}

export default useCart;