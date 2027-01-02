import React, { useEffect, useRef, useState } from "react";
import {
  FiArrowRight,
  FiShoppingCart,
  FiStar,
  FiCheck,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";
import "./TrendingShowcase.css";
import mainImage from "../assets/mainimage.png";
import jacket from "../assets/Jacket.png";

const DEFAULT_PRODUCTS = [
  {
    id: "denim-jeans",
    hotspotId: "denim-jeans",
    label: "Jeans",
    name: "Selvedge Slim-Fit Denim",
    category: "WINTER ESSENTIALS • BOTTOMS",
    price: 1299,
    mrp: 1999,
    rating: 4.9,
    reviews: "1.2K+",
    sizes: ["30", "32", "34", "36"],
    badge: "35% OFF",
    image: mainImage,
    description:
      "Heavyweight brushed cotton denim engineered for warmth and everyday flexibility.",
  },
  {
    id: "winter-jacket",
    hotspotId: "winter-jacket",
    label: "Jacket",
    name: "Urban Utility Winter Jacket",
    category: "WINTER ESSENTIALS • OUTERWEAR",
    price: 2499,
    mrp: 3499,
    rating: 4.8,
    reviews: "840+",
    sizes: ["S", "M", "L", "XL"],
    badge: "BESTSELLER",
    image: jacket,
    description:
      "Wind-resistant matte shell with soft fleece lining for chilly city evenings.",
  },
  {
    id: "thermal-hoodie",
    label: "Hoodie",
    name: "Heavyweight Fleece Hoodie",
    category: "WINTER ESSENTIALS • LAYERING",
    price: 1599,
    mrp: 2299,
    rating: 4.7,
    reviews: "620+",
    sizes: ["S", "M", "L", "XL"],
    badge: "NEW",
    image: jacket,
    description:
      "Brushed interior fleece with structured hood and rib-knit cuffs for daily wear.",
  },
  {
    id: "cargo-trousers",
    label: "Cargos",
    name: "Ripstop Explorer Cargos",
    category: "WINTER ESSENTIALS • BOTTOMS",
    price: 1799,
    mrp: 2599,
    rating: 4.8,
    reviews: "490+",
    sizes: ["30", "32", "34", "36"],
    badge: "25% OFF",
    image: mainImage,
    description:
      "Utility flap pockets with relaxed taper and articulated knees for easy movement.",
  },
  {
    id: "overshirt-shacket",
    label: "Overshirt",
    name: "Structured Flannel Shacket",
    category: "WINTER ESSENTIALS • OUTERWEAR",
    price: 1999,
    mrp: 2799,
    rating: 4.9,
    reviews: "930+",
    sizes: ["S", "M", "L", "XL"],
    badge: "TOP RATED",
    image: jacket,
    description:
      "Mid-weight woven overshirt that bridges smart-casual dinners and weekend trips.",
  },
];

const DEFAULT_HOTSPOTS = [
  {
    id: "denim-jeans",
    label: "Jeans",
    name: "Selvedge Slim-Fit Denim",
    position: { top: "58%", left: "64%" },
  },
  {
    id: "winter-jacket",
    label: "Jacket",
    name: "Urban Utility Winter Jacket",
    position: { top: "24%", left: "72%" },
  },
];

const formatPrice = (value) => {
  const num = Number(value);
  return Number.isFinite(num) ? num.toLocaleString("en-IN") : "0";
};

const TrendingShowcase = ({
  heroImage = mainImage,
  onExplore,
  hotspots = DEFAULT_HOTSPOTS,
  products = DEFAULT_PRODUCTS,
  onAddToCart,
}) => {
  const sliderItems =
    Array.isArray(products) && products.length > 0
      ? products.slice(0, 5)
      : DEFAULT_PRODUCTS;

  const safeHotspots =
    Array.isArray(hotspots) && hotspots.length > 0
      ? hotspots
      : DEFAULT_HOTSPOTS;

  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedSizes, setSelectedSizes] = useState(() => {
    const initial = {};
    sliderItems.forEach((item, idx) => {
      const key = item?.id ?? idx;
      const sizes = Array.isArray(item?.sizes) ? item.sizes : [];
      initial[key] = sizes[1] || sizes[0] || "M";
    });
    return initial;
  });
  const [addedId, setAddedId] = useState(null);
  const [seamPulse, setSeamPulse] = useState(false);
  const pointerStartX = useRef(null);

  useEffect(() => {
    if (activeIndex >= sliderItems.length) {
      setActiveIndex(0);
    }
  }, [activeIndex, sliderItems.length]);

  const activeProduct = sliderItems[activeIndex] || sliderItems[0];
  const activeProductKey = activeProduct?.id ?? activeIndex;
  const sizes =
    Array.isArray(activeProduct?.sizes) && activeProduct.sizes.length > 0
      ? activeProduct.sizes
      : ["S", "M", "L", "XL"];
  const currentSize = selectedSizes[activeProductKey] || sizes[0];

  const triggerSeamPulse = () => {
    setSeamPulse(false);
    requestAnimationFrame(() => {
      setSeamPulse(true);
      setTimeout(() => setSeamPulse(false), 650);
    });
  };

  const goToIndex = (index) => {
    const total = sliderItems.length;
    setActiveIndex(((index % total) + total) % total);
    triggerSeamPulse();
  };

  const handlePrev = () => goToIndex(activeIndex - 1);
  const handleNext = () => goToIndex(activeIndex + 1);

  const handleHotspotSelect = (spot) => {
    const matchedIdx = sliderItems.findIndex(
      (item) => item?.id === spot?.id || item?.hotspotId === spot?.id
    );
    if (matchedIdx !== -1) {
      setActiveIndex(matchedIdx);
      triggerSeamPulse();
    }
  };

  const handleSizeSelect = (productKey, size) => {
    setSelectedSizes((prev) => ({ ...prev, [productKey]: size }));
  };

  const handleAdd = () => {
    if (!activeProduct) return;
    if (onAddToCart) {
      onAddToCart({ ...activeProduct, selectedSize: currentSize });
    }
    setAddedId(activeProductKey);
    setTimeout(() => setAddedId(null), 1600);
  };

  const handlePointerDown = (e) => {
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e) => {
    if (pointerStartX.current === null) return;
    const deltaX = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(deltaX) < 45) return;
    if (deltaX < 0) handleNext();
    else handlePrev();
  };

  return (
    <div
      className={`ts-showcase-wrapper ${seamPulse ? "is-seam-active" : ""}`}
    >
      {/* LEFT: Main Hero Image stays fixed; right socket interlocks with second card */}
      <section className="ts-hero">
        <div className="ts-hero-media">
          <img src={mainImage || heroImage} alt="The Urban Explorer Edit" />
        </div>

        {/* Animated border-meeting bridge / socket on the right edge */}
        <div className="ts-seam-connector" aria-hidden="true">
          <span className="ts-seam-beam" />
          <span className="ts-seam-ring" />
        </div>

        <div className="ts-hero-body">
          <p className="ts-kicker">FEATURED COLLECTION • WINTER ESSENTIALS</p>
          <h2>The Urban Explorer Edit</h2>
          <p>Premium outerwear & daily staples curated for everyday comfort</p>
          <span className="ts-pill">STAY WARM • 20% OFF</span>
          <small>Starting from</small>
          <strong className="ts-hero-price">₹1,299</strong>
          <div className="ts-hero-rating">
            <b>★</b> 4.9 <span>(1.2K+ Reviews)</span>
          </div>
          <button type="button" onClick={onExplore}>
            Explore Collection <FiArrowRight />
          </button>
        </div>

        {/* Pulsating Hotspot Dots */}
        {/* {safeHotspots.map((spot, idx) => {
          const isActive =
            activeProduct?.id === spot?.id ||
            activeProduct?.hotspotId === spot?.id;
          return (
            <button
              key={spot?.id ?? idx}
              type="button"
              className={`ts-hotspot ${isActive ? "active" : ""}`}
              style={{
                top: spot?.position?.top ?? "50%",
                left: spot?.position?.left ?? "50%",
              }}
              onMouseEnter={() => handleHotspotSelect(spot)}
              onClick={() => handleHotspotSelect(spot)}
              aria-label={`View ${spot?.name || spot?.label || "product"}`}
            >
              <span className="ts-hotspot-pulse" />
              <span className="ts-hotspot-core" />
              <span className="ts-hotspot-tooltip">{spot?.label}</span>
            </button>
          );
        })} */}
      </section>

      {/* RIGHT: Mini Product Carousel / Slider */}
      <aside
        className="ts-preview-card ts-carousel-card"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
      >
        <div className="ts-preview-header" />

        <div className="ts-carousel-stage">
          {/* Round left arrow bridged into the first card's right notch */}
          <button
            type="button"
            className="ts-side-arrow ts-side-arrow--left ts-side-arrow--docked"
            onClick={handlePrev}
            aria-label="Previous item"
          >
            <FiChevronLeft />
          </button>

          <div className="ts-preview-content" key={activeProductKey}>
            <div className="ts-preview-img-box">
              <img
                src={activeProduct?.image || mainImage}
                alt={activeProduct?.name || "Featured product"}
              />
              {activeProduct?.badge && (
                <span className="ts-preview-badge">{activeProduct.badge}</span>
              )}
            </div>

            <div className="ts-preview-details">
              <p className="ts-item-cat">
                {activeProduct?.category || "WINTER ESSENTIALS"}
              </p>
              <h3>{activeProduct?.name || "Featured Item"}</h3>
              {activeProduct?.description && (
                <p className="ts-item-desc">{activeProduct.description}</p>
              )}

              <div className="ts-item-rating">
                <FiStar className="ts-star-icon" />
                <strong>{activeProduct?.rating ?? "4.8"}</strong>
                <span>({activeProduct?.reviews ?? "500+"} reviews)</span>
              </div>

              <div className="ts-price-row">
                <strong className="ts-price">
                  ₹{formatPrice(activeProduct?.price)}
                </strong>
                {activeProduct?.mrp != null && (
                  <span className="ts-mrp">
                    ₹{formatPrice(activeProduct.mrp)}
                  </span>
                )}
              </div>

              <div className="ts-size-section">
                <span className="ts-size-label">Select Size</span>
                <div className="ts-size-grid">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      className={`ts-size-btn ${
                        currentSize === size ? "selected" : ""
                      }`}
                      onClick={() => handleSizeSelect(activeProductKey, size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                className={`ts-add-btn ${
                  addedId === activeProductKey ? "added" : ""
                }`}
                onClick={handleAdd}
              >
                {addedId === activeProductKey ? (
                  <>
                    <FiCheck /> Added to Cart
                  </>
                ) : (
                  <>
                    <FiShoppingCart /> Add to Cart
                  </>
                )}
              </button>
            </div>
          </div>

          <button
            type="button"
            className="ts-side-arrow ts-side-arrow--right"
            onClick={handleNext}
            aria-label="Next item"
          >
            <FiChevronRight />
          </button>
        </div>

        <div
          className="ts-carousel-dots"
          role="tablist"
          aria-label="Slide indicators"
        >
          {sliderItems.map((item, idx) => (
            <button
              key={item?.id ?? idx}
              type="button"
              className={`ts-dot ${idx === activeIndex ? "active" : ""}`}
              onClick={() => goToIndex(idx)}
              aria-label={`Show ${item?.name || `item ${idx + 1}`}`}
              aria-selected={idx === activeIndex}
            />
          ))}
        </div>
      </aside>
    </div>
  );
};

export default TrendingShowcase;