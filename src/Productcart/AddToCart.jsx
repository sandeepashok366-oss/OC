import React from "react";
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
import useCart from "../../custom/useCart";

const initialProducts = [
  {
    id: 1,
    name: "Wireless Headphones",
    description: "Premium Sound Quality",
    price: 2499,
    oldPrice: 4999,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    quantity: 1,
    selected: true,
    stock: "In Stock",
    discount: "50% OFF"
  },
  {
    id: 2,
    name: "Smart Watch",
    description: "Track Your Fitness",
    price: 3999,
    oldPrice: 6999,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
    quantity: 1,
    selected: true,
    stock: "In Stock",
    discount: "43% OFF"
  },
  {
    id: 3,
    name: "Sports Shoes",
    description: "Lightweight & Stylish",
    price: 1999,
    oldPrice: 3499,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
    quantity: 1,
    selected: true,
    stock: "In Stock",
    discount: "43% OFF"
  }
];

const formatPrice = (price) => `₹${price.toLocaleString("en-IN")}`;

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
    removeProduct,
    removeSelected,
  } = useCart(initialProducts);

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
              onClick={removeSelected}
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
                    />
                    <span>{product.discount}</span>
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
                        onClick={() => removeProduct(product.id)}
                      >
                        <FaTrash /> Remove
                      </button>
                    </div>

                  </div>

                  <div className="atc-product-pricing">

                    <strong>{formatPrice(product.price)}</strong>

                    <del>{formatPrice(product.oldPrice)}</del>

                    <span className="atc-discount">
                      {product.discount}
                    </span>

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
                      onClick={() => removeProduct(product.id)}
                    >
                      <FaTrash />
                    </button>

                  </div>

                </div>
              ))}

            </div>
          )}

          <div className="atc-products-footer">
            <button className="atc-continue">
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
              <strong>{formatPrice(totalAmount)}</strong>
            </div>

            {/* Coupon */}

            

         

            <button
              className="atc-checkout"
              disabled={selectedProducts.length === 0}
              onClick={() => alert("Connect your checkout page here!")}
            >
              <FaLock />
              Proceed to Checkout
            </button>

           

          </div>

        </aside>

      </div>

    

     

    </div>
      </>
  );
}

export default AddToCart;