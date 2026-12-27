import React, { useState } from "react";
import "./NewProductCategories.css";
import { FaCartArrowDown, FaHeart, FaRegHeart } from "react-icons/fa";

// Apni local images yahan import karo:
// import deal1 from "../assets/deal1.jpg";

const DEMO_PRODUCTS = [
  {
    id: 1,
    name: "White Puff Sleeves Mini Bodycon Dress",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80",
    brand: "NIKE",
    originalPrice: "3,495",
    salePrice: "350",
    rating: 4.5,
    reviews: 48,
  },
  {
    id: 2,
    name: "Backless Side-slit Black Dress",
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&q=80",
    brand: "ADIDAS",
    originalPrice: "3,995",
    salePrice: "600",
    rating: 4.6,
    reviews: 85,
  },
  {
    id: 3,
    name: "Apricot One-shoulder Maxi Gown",
    image: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=600&q=80",
    brand: "SAMSUNG",
    originalPrice: "8,908",
    salePrice: "1,336",
    rating: 4.2,
    reviews: 122,
  },
  {
    id: 4,
    name: "Gathered Detail Strappy White Mini Dress",
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&q=80",
    brand: "APPLE",
    originalPrice: "3,995",
    salePrice: "400",
    rating: 4.8,
    reviews: 159,
  },
];

function GlassProductCard({ product }) {
  const [liked, setLiked] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const [quantity, setQuantity] = useState(0);

  const handleAdd = (e) => {
    e.stopPropagation();
    setJustAdded(true);
    setQuantity((q) => q + 1);
    setTimeout(() => setJustAdded(false), 700);
  };

  const updateQty = (e, delta) => {
    e.stopPropagation();
    setQuantity((q) => Math.max(0, q + delta));
  };

  return (
    <div className="np-glass-card">
      {/* Diagonal light reflection */}
      <span className="np-glass-streak" aria-hidden="true" />

      {/* Floating Glass Pills */}
      <div className="np-pill-row">
        <span className="np-glass-pill np-rating-pill">
          ★ {product.rating} <small>({product.reviews})</small>
        </span>

        <button
          type="button"
          className={`np-glass-pill np-heart-pill ${liked ? "is-liked" : ""}`}
          onClick={(e) => {
            e.stopPropagation();
            setLiked((v) => !v);
          }}
          aria-label="Wishlist"
        >
          {liked ? <FaHeart /> : <FaRegHeart />}
        </button>
      </div>

      {/* Product Image — direct child, no extra wrapper box */}
      <img
        className="np-card-img"
        src={product.image}
        alt={product.name}
        loading="lazy"
      />

      {/* Bottom info directly on dark glass */}
      <div className="np-card-body">
        <span className="np-brand">{product.brand}</span>

        <h3 className="np-title" title={product.name}>
          {product.name}
        </h3>

        <div className="np-price-row">
          <span className="np-sale">₹{product.salePrice}</span>
          <span className="np-mrp">₹{product.originalPrice}</span>
        </div>

        <div className="np-action">
          {justAdded ? (
            <button className="np-btn is-added" disabled>
              ✓ Added!
            </button>
          ) : quantity > 0 ? (
            <div className="np-qty">
              <button type="button" onClick={(e) => updateQty(e, -1)}>
                −
              </button>
              <span>{quantity}</span>
              <button type="button" onClick={(e) => updateQty(e, 1)}>
                +
              </button>
            </div>
          ) : (
            <button className="np-btn" onClick={handleAdd}>
              <FaCartArrowDown className="np-btn-icon" />
              <span>Add to Cart</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function NewProductCategories() {
  return (
    <section className="np-section">
      {/* Soft pastel blobs on white page so dark glass refracts something */}
      <div className="np-bg-blob np-blob-1" />
      <div className="np-bg-blob np-blob-2" />
      <div className="np-bg-blob np-blob-3" />

      <div className="np-head">
        <h2>Trending Picks</h2>
        <p>Smoked Glass Cards on Clean White</p>
      </div>

      <div className="np-grid">
        {DEMO_PRODUCTS.map((p) => (
          <GlassProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}

export default NewProductCategories;