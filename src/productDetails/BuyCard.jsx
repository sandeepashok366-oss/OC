import React, { useState } from "react";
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
  onAddToCart,
  onBuyNow,
}) {
  const [quantity, setQuantity] = useState(1);
  const [wishlisted, setWishlisted] = useState(false);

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

  return (
    <aside className="buy-card">
      {/* Price Section */}
      <div className="buy-card__price-section">
        <div className="buy-card__price-row">
          <span className="buy-card__price">₹{price * quantity}</span>
          <span className="buy-card__mrp">₹{mrp * quantity}</span>
          <span className="buy-card__discount">-{discount}% OFF</span>
        </div>
        <p className="buy-card__tax">Inclusive of all taxes</p>
      </div>

      {/* Stock & Seller */}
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

      {/* Delivery Info */}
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

        {/* Policy List */}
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

      <hr className="buy-card__divider" />

      {/* Quantity Selector */}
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

      {/* Action Buttons */}
      <div className="buy-card__actions">
        <button
          type="button"
          className="buy-card__btn buy-card__btn--cart"
          onClick={() => onAddToCart?.(quantity)}
        >
          <ShoppingCart size={18} />
          <span>Add to Cart</span>
        </button>

        <button
          type="button"
          className="buy-card__btn buy-card__btn--buy"
          onClick={() => onBuyNow?.(quantity)}
        >
          <ShoppingBag size={18} />
          <span>Buy Now</span>
          <ArrowRight size={17} className="buy-card__btn-arrow" />
        </button>
      </div>

      

      
    </aside>
  );
}