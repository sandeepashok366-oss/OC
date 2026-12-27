import React, { useEffect, useRef, useState } from "react";
import {
  MapPin,
  RotateCcw,
  Banknote,
  ShieldCheck,
  ShoppingCart,
  ShoppingBag,
  ArrowRight,
  Heart,
  Share2,
  Minus,
  Plus,
  BadgeCheck,
} from "lucide-react";
import "./BuyCard.css";

export default function BuyCard({
  price = 299,
  mrp = 499,
  discount = 40,
  seller = "DemoShop Seller",
  location = "Mumbai 400001",
  deliveryDate = "Tomorrow, Dec 25",
  orderWithin = "4 hrs 12 mins",
  inStock = true,
  image,
  onAddToCart,
  onBuyNow,
}) {
  const [quantity, setQuantity] = useState(1);
  const [wishlisted, setWishlisted] = useState(false);
  const [cartStep, setCartStep] = useState(""); // "", "run", "done"
  const [buyStep, setBuyStep] = useState(""); // "", "to-truck", ...
  const cartTimers = useRef([]);
  const buyTimers = useRef([]);
  const orderQty = useRef(1);
  const buyCalled = useRef(false);

  // component hatne par timers band karein
  useEffect(
    () => () => {
      cartTimers.current.forEach(clearTimeout);
      buyTimers.current.forEach(clearTimeout);
    },
    []
  );

  const handleAddToCart = () => {
    if (cartStep) return;
    onAddToCart?.(quantity);
    setCartStep("run");
    cartTimers.current = [
      setTimeout(() => setCartStep("done"), 2400),
      setTimeout(() => setCartStep(""), 4400),
    ];
  };

  const handleBuyNow = () => {
    if (buyStep) return;
    orderQty.current = quantity;
    buyCalled.current = false;
    setBuyStep("to-truck");
    buyTimers.current = [
      setTimeout(() => setBuyStep("to-truck drive"), 1000),
      setTimeout(() => setBuyStep("to-truck drive done"), 2400),
      // animation poora dikhne ke baad onBuyNow chalega
      setTimeout(() => {
        buyCalled.current = true;
        onBuyNow?.(orderQty.current);
      }, 3300),
    ];
  };

  // Order button par click: pending onBuyNow turant chalao, phir reset
  const handleBuyReset = () => {
    if (!buyCalled.current) {
      buyTimers.current.forEach(clearTimeout);
      buyCalled.current = true;
      onBuyNow?.(orderQty.current);
    }
    setBuyStep("");
  };

  const handleDecrease = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  };

  const handleIncrease = () => {
    setQuantity((prev) => prev + 1);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: document.title,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
  };

  const orderDone = buyStep.includes("done");

  
     return (
    <aside className="buy-card">
      {/* 1. Price Section */}
      <div className="buy-card__price-section">
        <div className="buy-card__price-row">
          <span className="buy-card__price">₹{price * quantity}</span>
          <span className="buy-card__mrp">₹{mrp * quantity}</span>
          <span className="buy-card__discount">-{discount}% OFF</span>
        </div>
        <p className="buy-card__tax">Inclusive of all taxes</p>
      </div>

      {/* 2. Stock & Seller */}
      <div className="buy-card__stock-section">
        <div className="buy-card__stock">
          <span className={`buy-card__dot ${inStock ? "in-stock" : "out-stock"}`} />
          <span>{inStock ? "In Stock" : "Out of Stock"}</span>
        </div>
        <p className="buy-card__seller">
          Sold by <strong>{seller}</strong>
          <BadgeCheck size={15} className="buy-card__verified-icon" />
        </p>
      </div>

      <hr className="buy-card__divider" />

      {/* 3. Quantity Selector (In Stock ke neeche) */}
      <div className="buy-card__quantity-row">
        <label className="buy-card__quantity-label">Quantity:</label>
        <div className="buy-card__stepper">
          <button
            type="button"
            className="buy-card__stepper-btn"
            onClick={handleDecrease}
            aria-label="Decrease quantity"
          >
            <Minus size={14} />
          </button>
          <span className="buy-card__stepper-value">{quantity}</span>
          <button
            type="button"
            className="buy-card__stepper-btn"
            onClick={handleIncrease}
            aria-label="Increase quantity"
          >
            <Plus size={14} />
          </button>
        </div>
      </div>

      {/* 4. Action Buttons */}
      <div className="buy-card__actions">
        {/* Add to Cart */}
        <button
          type="button"
          className={`buy-card__btn buy-card__btn--cart bc-atc ${cartStep}`}
          onClick={handleAddToCart}
        >
          <span className="bc-atc-label">
            <ShoppingCart size={18} />
            <span>Add to Cart</span>
          </span>

          {cartStep === "run" && (
            <span className="bc-mover" aria-hidden="true">
              {image ? (
                <img className="bc-item" src={image} alt="" />
              ) : (
                <span className="bc-item" />
              )}
              <svg className="bc-cart" viewBox="0 0 48 40">
                <path d="M2 4h7l3 6" fill="none" stroke="#111" strokeWidth="3" strokeLinecap="round" />
                <path d="M11 10h34l-5 18H17z" fill="#fff" stroke="#111" strokeWidth="3" strokeLinejoin="round" />
                <circle cx="20" cy="35" r="4" fill="#111" />
                <circle cx="37" cy="35" r="4" fill="#111" />
              </svg>
              <span className="bc-badge">×{quantity}</span>
            </span>
          )}

          <span className="bc-added" aria-live="polite">
            {cartStep === "done" && (
              <>
                Added
                <svg className="bc-tick" viewBox="0 0 24 24">
                  <path d="M4 12.5l5 5L20 6.5" />
                </svg>
              </>
            )}
          </span>
        </button>

        {/* Buy Now */}
        <div className={`bc-buy ${buyStep}`}>
          <button
            type="button"
            className="buy-card__btn buy-card__btn--buy bc-buy-btn"
            onClick={handleBuyNow}
            disabled={buyStep !== ""}
          >
            <ShoppingBag size={18} />
            <span>Buy Now</span>
            <ArrowRight size={17} className="buy-card__btn-arrow" />
          </button>

          <div className="bc-road" aria-hidden="true">
            <svg className="bc-truck" viewBox="0 0 180 90">
              <rect x="5" y="10" width="112" height="58" rx="8" fill="#2563eb" />
              <rect x="5" y="10" width="112" height="12" rx="6" fill="#60a5fa" />
              <g stroke="#fff" strokeWidth="3" fill="none" strokeLinejoin="round">
                <rect x="46" y="34" width="30" height="8" />
                <path d="M49 42v18h24V42M61 34v26" />
                <path d="M61 34c-4-10-15-6-8 0zM61 34c4-10 15-6 8 0z" />
              </g>
              <path d="M121 28h28l23 23v17h-51z" fill="#1e3a8a" />
              <path d="M128 34h18l15 16h-33z" fill="#dbeafe" />
              <rect x="167" y="57" width="7" height="7" rx="2" fill="#fde047" />
              <g className="bc-wheel">
                <circle cx="38" cy="70" r="13" fill="#1f2937" />
                <circle cx="38" cy="70" r="5" fill="#d1d5db" />
                <path d="M38 59v22M27 70h22" stroke="#d1d5db" strokeWidth="2" />
              </g>
              <g className="bc-wheel">
                <circle cx="146" cy="70" r="13" fill="#1f2937" />
                <circle cx="146" cy="70" r="5" fill="#d1d5db" />
                <path d="M146 59v22M135 70h22" stroke="#d1d5db" strokeWidth="2" />
              </g>
            </svg>
          </div>

          <button
            type="button"
            className="buy-card__btn bc-order"
            onClick={handleBuyReset}
            disabled={!orderDone}
          >
            <span>Order</span>
            <svg className="bc-tick" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 12.5l5 5L20 6.5" />
            </svg>
          </button>
        </div>
      </div>

      <hr className="buy-card__divider" />

      {/* 5. Delivery Info & Policies (neeche) */}
      <div className="buy-card__delivery-section">
        <div className="buy-card__location">
          <MapPin size={16} className="buy-card__icon-muted" />
          <span>
            Deliver to <strong>{location}</strong> –{" "}
            <button type="button" className="buy-card__update-btn">
              Update
            </button>
          </span>
        </div>

        <p className="buy-card__free-delivery">
          FREE Delivery by {deliveryDate}
        </p>
        <p className="buy-card__countdown">
          Order within <span>{orderWithin}</span>
        </p>

        <ul className="buy-card__policies">
          <li>
            <RotateCcw size={15} className="buy-card__icon-muted" />
            <span>7-Day Return Policy</span>
          </li>
          <li>
            <Banknote size={15} className="buy-card__icon-muted" />
            <span>Cash on Delivery Available</span>
          </li>
          <li>
            <ShieldCheck size={15} className="buy-card__icon-muted" />
            <span>Secure Transaction</span>
          </li>
        </ul>
      </div>
    </aside>
  );
  
}