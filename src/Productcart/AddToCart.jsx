import React, {useState} from "react";
import "./AddToCart.css";

import {
  FaShoppingCart,
  FaTrash,
  FaHeart,
  FaArrowLeft,
  FaTag,
  FaLock,
  FaPlus,
  FaMinus,
  FaBoxOpen,
  FaCheckCircle
} from "react-icons/fa";
import Header from "../Layout/Header";
import useCart from "../Custom/useCart";
import { useNavigate } from "react-router-dom";

const formatPrice = (price) => `₹${Number(price || 0).toLocaleString("en-IN")}`;

function AddToCart() {
  const {
    products,
    selectedProducts,
    allSelected,
    subtotal,
    savings,
    shipping,
    totalAmount,
    updateQuantity,
    toggleProduct,
    selectAll,
    pending,
    askRemove,
    askRemoveSelected,
    cancelRemove,
    confirmRemove,
  } = useCart();
  const navigate = useNavigate();
const [couponCode, setCouponCode] = useState("");
const [appliedCoupon, setAppliedCoupon] = useState(null);
const [couponMessage, setCouponMessage] = useState("");
const [couponError, setCouponError] = useState(false);

const coupons = {
  SANDEEP10: {
    discount: 10,
    minOrder: 500,
  },
  SANDEEP20: {
    discount: 20,
    minOrder: 1000,
  },
  SANDEEP15: {
    discount: 15,
    minOrder: 300,
  },
};

const couponDiscount = appliedCoupon
  ? Math.round(subtotal * appliedCoupon.discount / 100)
  : 0;

const discountedTotal = Math.max(
  0,
  subtotal - couponDiscount + shipping
);

const applyCoupon = () => {
  const code = couponCode.trim().toUpperCase();

  if (!code) {
    setCouponError(true);
    setCouponMessage("Please enter a coupon code.");
    return;
  }

  const coupon = coupons[code];

  if (!coupon) {
    setCouponError(true);
    setCouponMessage("Invalid coupon code!");
    return;
  }

  if (subtotal < coupon.minOrder) {
    setCouponError(true);
    setCouponMessage(
      `Minimum order amount is ${formatPrice(coupon.minOrder)}`
    );
    return;
  }

  setAppliedCoupon(coupon);
  setCouponCode(code);
  setCouponError(false);
  setCouponMessage(
    `${coupon.discount}% discount applied successfully!`
  );
};

const removeCoupon = () => {
  setAppliedCoupon(null);
  setCouponCode("");
  setCouponMessage("");
  setCouponError(false);
};
  return (
    <>
  <Header/>
    <div className="atc-page">

      {/* Cart Heading */}

      <div className="atc-heading">
        <div className="atc-heading-icon">
          <FaShoppingCart />
        </div>

        <div>
          <h1>Your Shopping Cart</h1>
          <p>
            Review your items and proceed to checkout
          </p>
        </div>
      </div>

      {/* Main Cart Layout */}

      <div className="atc-layout">

        {/* LEFT PRODUCT SECTION */}

        <section className="atc-products-section">

          <div className="atc-products-header">

            <label className="atc-select-all">
              <input
                type="checkbox"
                checked={allSelected}
                onChange={selectAll}
              />
              Select All ({products.length})
            </label>

            <button
              className="atc-clear-btn"
              onClick={askRemoveSelected}
              disabled={selectedProducts.length === 0}
            >
              <FaTrash />
              Remove Selected
            </button>

          </div>

          {products.length === 0 ? (
            <div className="atc-empty">
              <FaBoxOpen />
              <h2>Your cart is empty!</h2>
              <p>Add some products to continue shopping.</p>
            </div>
          ) : (
            <div className="atc-product-list">

              {products.map((product) => (
                <div className="atc-product-card" key={product.id}>

                  <div className="atc-product-check">
                    <input
                      type="checkbox"
                      checked={product.selected}
                      onChange={() => toggleProduct(product.id)}
                    />
                  </div>

                  <div className="atc-product-image">
                    <img
                      src={product.image}
                      alt={product.name}
                  onClick={()=>navigate("/productdetails")}  />
                    
                  </div>

                  <div className="atc-product-info">

                    <h3>{product.name}</h3>

                    <p>{product.description}</p>

                    <span className="atc-stock">
                      <FaCheckCircle />
                      {product.stock}
                    </span>

                    <div className="atc-mobile-price">
                      {formatPrice(product.price)}
                    </div>

                    <div className="atc-mobile-actions">
                      <div className="atc-quantity">
                        <button
                          onClick={() => updateQuantity(product.id, -1)}
                          aria-label="Decrease quantity"
                        >
                          <FaMinus />
                        </button>

                        <span>{product.quantity}</span>

                        <button
                          onClick={() => updateQuantity(product.id, 1)}
                          aria-label="Increase quantity"
                        >
                          <FaPlus />
                        </button>
                      </div>

                      <button
                        className="atc-remove"
                        onClick={() => askRemove(product)}
                      >
                        <FaTrash /> Remove
                      </button>
                    </div>

                  </div>

                  <div className="atc-product-pricing">

                    <strong>{formatPrice(product.price)}</strong>

                    <del>{formatPrice(product.oldPrice)}</del>

                    
                   {product.oldPrice > product.price && (
  <del>{formatPrice(product.oldPrice)}</del>
)}

                  </div>

                  <div className="atc-desktop-quantity">
                    <div className="atc-quantity">

                      <button
                        onClick={() => updateQuantity(product.id, -1)}
                        aria-label="Decrease quantity"
                      >
                        <FaMinus />
                      </button>

                      <span>{product.quantity}</span>

                      <button
                        onClick={() => updateQuantity(product.id, 1)}
                        aria-label="Increase quantity"
                      >
                        <FaPlus />
                      </button>

                    </div>
                  </div>

                  <div className="atc-item-total">
                    {formatPrice(product.price * product.quantity)}
                  </div>

                  <div className="atc-product-actions">

                    <button title="Add to wishlist">
                      <FaHeart />
                    </button>

                    <button
                      title="Remove product"
                      onClick={() => askRemove(product)}
                    >
                      <FaTrash />
                    </button>

                  </div>

                </div>
              ))}

            </div>
          )}

          <div className="atc-products-footer">
            <button className="atc-continue" onClick={()=>navigate("/product-categories")}>
              <FaArrowLeft />
              Continue Shopping
            </button>

            <span>
              {selectedProducts.length} items selected
            </span>
          </div>

        </section>

        {/* RIGHT ORDER SUMMARY */}

        <aside className="atc-summary">

          <div className="atc-summary-heading">
            <FaTag />
            <h2>Order Summary</h2>
          </div>

          <div className="atc-summary-body">

            <div className="atc-summary-row">
              <span>Subtotal</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>

            <div className="atc-summary-row atc-saving">
              <span>Product Savings</span>
              <strong>- {formatPrice(savings)}</strong>
            </div>

            <div className="atc-summary-row">
              <span>Shipping Fee</span>
              <strong className={shipping === 0 ? "atc-free" : ""}>
                {shipping === 0 ? "FREE" : formatPrice(shipping)}
              </strong>
            </div>

            <div className="atc-summary-divider"></div>

   <div className="atc-total-row">
  <span>Total Amount</span>
  <strong>
    {formatPrice(discountedTotal)}
  </strong>
</div>

{/* Coupon Section */}

<div className="atc-coupon">

  <h3>
    <FaTag />
    Apply Coupon
  </h3>

  {!appliedCoupon ? (
    <div className="atc-coupon-input">

      <input
        type="text"
        placeholder="Enter coupon code"
        value={couponCode}
        onChange={(e) => setCouponCode(e.target.value)}
      />

      <button onClick={applyCoupon}>
        Apply
      </button>

    </div>
  ) : (
    <div className="atc-applied-coupon">

      <span>
        <FaCheckCircle />
        {couponCode} Applied
      </span>

      <button onClick={removeCoupon}>
        Remove
      </button>

    </div>
  )}

  {couponMessage && (
    <p className={
      couponError
        ? "atc-coupon-error"
        : "atc-coupon-success"
    }>
      {couponMessage}
    </p>
  )}

  {!appliedCoupon && (
    <small>
      Try SANDEEP10, SANDEEP20 or SANDEEP15
    </small>
  )}

  {appliedCoupon && (
    <div className="atc-summary-row atc-coupon-saving">
      <span>Coupon Discount</span>
      <strong>
        - {formatPrice(couponDiscount)}
      </strong>
    </div>
  )}

</div>

            {/* Coupon */}

            

         

            <button
              className="atc-checkout"
              disabled={selectedProducts.length === 0}
             onClick={() => navigate("/checkout")}
            >
              <FaLock />
              Proceed to Checkout
            </button>

           

          </div>

        </aside>

      </div>

    

     

    </div>

      {/* Delete popup */}
      {pending && (
        <div className="cp-overlay" onClick={cancelRemove}>
          
          <div
            className="cp-box"
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="cp-close" onClick={cancelRemove} aria-label="Close">
              ✕
            </button>
            <div className="cp-icon">✕</div>
            <h2>Are you sure?</h2>
            <p>{pending.message}</p>
            <div className="cp-actions">
              <button className="cp-no" onClick={cancelRemove}>
                No, Cancel
              </button>
              <button className="cp-yes" onClick={confirmRemove}>
                Yes, Remove
              </button>
            </div>
          </div>
        </div>
      )}
      </>
  );
}

export default AddToCart;