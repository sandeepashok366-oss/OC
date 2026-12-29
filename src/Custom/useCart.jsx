import { useState } from "react";

const COUPON_CODE = "DEMO10";
const COUPON_RATE = 0.1;
const FREE_SHIPPING_LIMIT = 999;
const SHIPPING_FEE = 99;

function useCart(initialProducts) {
  const [products, setProducts] = useState(initialProducts);
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [message, setMessage] = useState("");

  // Derived values (inke liye alag state ki zarurat nahi)
  const selectedProducts = products.filter((p) => p.selected);
  const allSelected =
    products.length > 0 && products.every((p) => p.selected);

  const subtotal = selectedProducts.reduce(
    (total, p) => total + p.price * p.quantity,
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
    updateQuantity,
    toggleProduct,
    selectAll,
    removeProduct,
    removeSelected,
    applyCoupon,
  };
}

export default useCart;