import React, { useState } from "react";
import "./ProductCategories.css";

const ProductCategories = () => {
  const [activeDropdown, setActiveDropdown] = useState("Style");
  const [selectedStyles, setSelectedStyles] = useState([]);
  const [shipsIn7Days, setShipsIn7Days] = useState(false);
  const [bagItems, setBagItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);

  const sidebarLinks = [
    "NEW NOW",
    "WOMEN",
    "JEWELLERY",
    "ACCESSORIES",
    "MEN",
    "READY TO SHIP",
    "DESIGNERS",
    "CURATED FOR YOU",
    "CELEBRITY STYLES",
    "WEDDING",
    "IFTAR PARTY",
    "GIFTING",
    "CONTACT US",
  ];

  const styleOptions = [
    "Dresses",
    "Gowns",
    "Jacket Sets",
    "Jackets",
    "Kaftans",
    "Kurta Sets",
    "Kurtas",
    "Shirts",
    "Shirt Sets",
  ];

  const filters = ["Style", "Designers", "Size", "Color", "Price", "Ships In"];

  const products = [
    {
      id: 1,
      name: "White Puff Sleeves Mini Bodycon Dress",
      image:
        "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=800&q=80",
      originalPrice: "3,495",
      salePrice: "350",
    },
    {
      id: 2,
      name: "Backless Side-slit Black Dress",
      image:
        "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=800&q=80",
      originalPrice: "3,995",
      salePrice: "600",
    },
    {
      id: 3,
      name: "Apricot One-shoulder Maxi Gown",
      image:
        "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80",
      originalPrice: "8,908",
      salePrice: "1,336",
    },
    {
      id: 4,
      name: "Gathered Detail Strappy White Mini Dress",
      image:
        "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80",
      originalPrice: "3,995",
      salePrice: "400",
    },
    {
      id: 5,
      name: "Blue Plunge Neck Flowy Maxi Dress",
      image:
        "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80",
      originalPrice: "4,299",
      salePrice: "549",
    },
    {
      id: 6,
      name: "White Off-Shoulder Ruffle Short Dress",
      image:
        "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=800&q=80",
      originalPrice: "2,899",
      salePrice: "399",
    },
    {
      id: 7,
      name: "Red Flared Evening Maxi Dress",
      image:
        "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?auto=format&fit=crop&w=800&q=80",
      originalPrice: "5,499",
      salePrice: "799",
    },
    {
      id: 8,
      name: "Black Floral Embroidered Midi Dress",
      image:
        "https://images.unsplash.com/photo-1596783074918-c84cb06531ca?auto=format&fit=crop&w=800&q=80",
      originalPrice: "3,199",
      salePrice: "450",
    },
  ];

  const toggleDropdown = (filter) => {
    setActiveDropdown(activeDropdown === filter ? null : filter);
  };

  const handleStyleCheck = (option) => {
    if (selectedStyles.includes(option)) {
      setSelectedStyles(selectedStyles.filter((item) => item !== option));
    } else {
      setSelectedStyles([...selectedStyles, option]);
    }
  };

  const handleAddToBag = (id) => {
    if (!bagItems.includes(id)) {
      setBagItems([...bagItems, id]);
    }
  };

  const handleAddToWishlist = (id) => {
    if (!wishlistItems.includes(id)) {
      setWishlistItems([...wishlistItems, id]);
    }
  };

  const handleChooseOptions = (product) => {
    // Yahan aap apna size/option modal ya product detail page open kar sakte hain
    console.log("Choose options for:", product.name);
  };

  return (
    <div className="ensemble-page">
      {/* Header */}
      <header className="header">
        <div className="logo">ENSEMBLE</div>
        <div className="header-icons">
          <button className="icon-btn" aria-label="Search">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
          <button className="icon-btn" aria-label="User">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </button>
          <button className="icon-btn bag-btn" aria-label="Bag">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <span className="bag-count">{bagItems.length}</span>
          </button>
          <button className="icon-btn" aria-label="Wishlist">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
          <button className="icon-btn whatsapp-green" aria-label="WhatsApp">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="#25D366">
              <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z" />
            </svg>
          </button>
          <div className="currency-selector">
            <span>INR</span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="main-container">
        {/* Left Sidebar */}
        <aside className="sidebar">
          <ul>
            {sidebarLinks.map((link, index) => (
              <li
                key={index}
                className={
                  link === "READY TO SHIP" || link === "IFTAR PARTY"
                    ? "highlight-red"
                    : ""
                }
              >
                {link}
              </li>
            ))}
          </ul>
        </aside>

        {/* Right Content */}
        <main className="content-area">
          <div className="category-header">
            <h1>
              Dresses <span className="item-count">( 7422 items )</span>
            </h1>
            <div className="breadcrumb">
              <span>Home</span> &gt; <span>Women</span> &gt;{" "}
              <span>Clothing</span> &gt; <span className="active">Dresses</span>
            </div>
          </div>

          {/* Filter Bar */}
          <div className="filter-bar">
            <div className="filter-left">
              {filters.map((filter) => (
                <div className="filter-item-wrapper" key={filter}>
                  <button
                    className={`filter-btn ${
                      activeDropdown === filter ? "active" : ""
                    }`}
                    onClick={() => toggleDropdown(filter)}
                  >
                    <span>{filter}</span>
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className={`chevron ${
                        activeDropdown === filter ? "open" : ""
                      }`}
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>

                  {/* Style Dropdown */}
                  {filter === "Style" && activeDropdown === "Style" && (
                    <div className="dropdown-menu style-dropdown">
                      {styleOptions.map((option) => (
                        <label key={option} className="dropdown-option">
                          <input
                            type="checkbox"
                            checked={selectedStyles.includes(option)}
                            onChange={() => handleStyleCheck(option)}
                          />
                          <span>{option}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="filter-right">
              <label className="toggle-label">
                <span className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={shipsIn7Days}
                    onChange={(e) => setShipsIn7Days(e.target.checked)}
                  />
                  <span className="slider"></span>
                </span>
                <span>Ships In 7 Days</span>
              </label>

              <div className="sort-by">
                <span className="sort-label">Sort By :</span>
                <button className="sort-btn">
                  <span>Default</span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Product Grid - Lulu & Sky Card Style + Choose Options Overlay */}
          <div className="product-grid">
            {products.map((product) => {
              const isWishlisted = wishlistItems.includes(product.id);
              return (
                <div className="product-card" key={product.id}>
                  <div className="card-top">
                    <div className="image-wrapper">
                      <img src={product.image} alt={product.name} />
                      <button
                        type="button"
                        className={`card-heart-btn ${isWishlisted ? "active" : ""}`}
                        aria-label={isWishlisted ? "Wishlisted" : "Add to Wishlist"}
                        onClick={() => handleAddToWishlist(product.id)}
                      >
                        <svg
                          width="22"
                          height="22"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#111111"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path
                            d="M12 20.5s-7-4.5-8.8-9.2C1.9 7.8 4.2 4.5 7.7 4.5c2 0 3.3 1 4.3 2.3 1-1.3 2.3-2.3 4.3-2.3 3.5 0 5.8 3.3 4.5 6.8-1.8 4.7-8.8 9.2-8.8 9.2z"
                            fill={isWishlisted ? "#111111" : "none"}
                          />
                          <circle cx="17.5" cy="17.5" r="4.3" fill="#ffffff" stroke="#111111" strokeWidth="1.5" />
                          <line x1="17.5" y1="15.5" x2="17.5" y2="19.5" />
                          <line x1="15.5" y1="17.5" x2="19.5" y2="17.5" />
                        </svg>
                      </button>
                      <button
                        type="button"
                        className="choose-options-btn"
                        onClick={() => handleChooseOptions(product)}
                      >
                        CHOOSE OPTIONS
                      </button>
                    </div>

                    {/* Existing Hover Action Bar */}
                    <div className="hover-actions">
                      <button
                        className="add-to-bag-btn"
                        onClick={() => handleAddToBag(product.id)}
                      >
                        {bagItems.includes(product.id) ? "Added to Bag" : "Add to Bag"}
                      </button>
                      <button
                        className="add-to-wishlist-btn"
                        onClick={() => handleAddToWishlist(product.id)}
                      >
                        {isWishlisted ? "Wishlisted" : "Add to Wishlist"}
                      </button>
                    </div>
                  </div>

                  <div className="product-info">
                    <h3 className="product-title" title={product.name}>
                      {product.name}
                    </h3>
                    <div className="price-row">
                      <span className="original-price">₹{product.originalPrice}</span>
                      <span className="sale-price">₹{product.salePrice}</span>
                      <span className="fast-delivery">
                        <svg
                          width="15"
                          height="12"
                          viewBox="0 0 24 18"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                        >
                          <rect x="1" y="4" width="13" height="10" rx="1" />
                          <path d="M14 7h4l3 3v4h-7V7z" />
                          <circle cx="6" cy="15" r="2" fill="#fff" />
                          <circle cx="18" cy="15" r="2" fill="#fff" />
                        </svg>
                        FAST DELIVERY
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </main>
      </div>

      {/* Back to Top Button */}
      <button
        className="back-to-top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <span className="arrow-up">↑</span> BACK TO TOP
      </button>
    </div>
  );
};

export default ProductCategories;