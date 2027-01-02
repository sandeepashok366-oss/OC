import React, { useEffect, useMemo, useState } from "react";
import "./ProductCategories.css";
import { FaSortUp, FaCaretDown, FaArrowUp } from "react-icons/fa";
import deal1 from "../assets/AllProduct/ShirtA.png";
import deal2 from "../assets/AllProduct/PantA.png";
import deal3 from "../assets/AllProduct/TshirtA.png";
import deal4 from "../assets/AllProduct/SuitA.png";
import deal5 from "../assets/deal5.webp";
import deal6 from "../assets/deals6.jpg";
import deal7 from "../assets/deals7.webp";
import deal8 from "../assets/deals8.webp";
import deal9 from "../assets/deals9.webp";
import { FaCartArrowDown } from "react-icons/fa";
import feast from "../assets/feast.png";
import glow from "../assets/Glow.png";
import glow1 from "../assets/glow1.png";
import newY from "../assets/newY.png";

import move1 from "../assets/move1.png";
import move2 from "../assets/move2.png";
import move3 from "../assets/move3.png";
import move4 from "../assets/move4.png";
import move5 from "../assets/move5.png";
import move6 from "../assets/move6.png";
import move7 from "../assets/move7.png";
import {useWishlist} from "../Custom/WishlistContext";
import Header from "../Layout/Header";
import Footer from "../Layout/Footer";
import All from "../assets/All/All.png";
import AllBeauty from "../assets/All/AllBeauty.png";
import AllElectronic from "../assets/All/AllElectronic.png";
import AllFashion from "../assets/All/AllFashion.png";
import AllHome from "../assets/All/AllHome.png";
import AllKid from "../assets/All/AllKid.png";
import AllMens from "../assets/All/AllMens.png";
import AllSports from "../assets/All/AllSports.png";
import AllWomen from "../assets/All/AllWomen.png";
import Allmore from "../assets/All/Allmore.png";
import { useNavigate } from "react-router-dom";
import ListCard from "./ListCard";
import HeartButton from "../Custom/HeartButton";

// Second / Hover images
import ShirtB from "../assets/AllProduct/ShirtB.png";
import TshirtB from "../assets/AllProduct/TShirtB.png";
import PantB from "../assets/AllProduct/PantB.png";
import SuitB from "../assets/AllProduct/SuitB.png";

import cA from "../assets/AllProduct/cA.png";
import cB from "../assets/AllProduct/cB.png";
import cC from "../assets/AllProduct/cC.png";
import cD from "../assets/AllProduct/cD.png";
import cE from "../assets/AllProduct/cE.png";
import cF from "../assets/AllProduct/cF.png";
import cG from "../assets/AllProduct/cG.png";
import cH from "../assets/AllProduct/cH.png";
import cI from "../assets/AllProduct/cI.png";
import cBootle from "../assets/AllProduct/cBootle.png";
import cElectric from "../assets/AllProduct/cElectric.png";
import cKeyboard from "../assets/AllProduct/cKeyboard.png";
import useCart from "../Custom/useCart";
import tag from "../assets/bannerColor.png";
import EShopBanner from "./EShopBanner";
import TrendingShowcase from "./TrendingShowCase";
const secondaryImages = [
      ShirtB, PantB,TshirtB,SuitB, cA, cB, cC, cD, cE, cF, cG, cH, cI, cBootle, cElectric, cKeyboard,
];

const categories = [
  { name: "All", icon: All },
  { name: "Fashion", icon: AllFashion },
  { name: "Device", icon: AllElectronic },
  { name: "Beauty", icon: AllBeauty },
  { name: "Home", icon: AllHome },
  { name: "Sports", icon: AllSports },
  { name: "Kids", icon: AllKid },
  { name: "Men's", icon: AllMens },
  { name: "Women's", icon: AllWomen },
  { name: "More", icon: Allmore },
];

const products = [
  { id: 1, name: "White Puff Sleeves Mini Bodycon Dress", image: deal1, originalPrice: "3,495", salePrice: "350" },
  { id: 2, name: "Backless Side-slit Black Dress", image: deal2, originalPrice: "3,995", salePrice: "600" },
  { id: 3, name: "Apricot One-shoulder Maxi Gown", image: deal3, originalPrice: "8,908", salePrice: "1,336" },
  { id: 4, name: "Gathered Detail Strappy White Mini Dress", image: deal4, originalPrice: "3,995", salePrice: "400" },
  { id: 5, name: "Blue Plunge Neck Flowy Maxi Dress", image: deal5, originalPrice: "4,299", salePrice: "549" },
  { id: 6, name: "White Off-Shoulder Ruffle Short Dress", image: deal6, originalPrice: "2,899", salePrice: "399" },
  { id: 7, name: "Red Flared Evening Maxi Dress", image: deal7, originalPrice: "5,499", salePrice: "799" },
  { id: 8, name: "Black Floral Embroidered Midi Dress", image: deal8, originalPrice: "3,199", salePrice: "450" },
  { id: 9, name: "Black Floral Embroidered Midi Dress", image: deal9, originalPrice: "3,199", salePrice: "450" },
  { id: 10, name: "Festive Collection Special Dress", image: feast, originalPrice: "3,199", salePrice: "450" },
  { id: 11, name: "Premium Glow Collection", image: glow, originalPrice: "3,199", salePrice: "450" },
  { id: 12, name: "New Year Special Collection", image: newY, originalPrice: "3,199", salePrice: "450" },
  { id: 13, name: "Glow Beauty Collection", image: glow1, originalPrice: "3,199", salePrice: "450" },
  { id: 14, name: "Premium Fashion Collection", image: move1, originalPrice: "3,199", salePrice: "450" },
  { id: 15, name: "Latest Fashion Collection", image: move2, originalPrice: "3,199", salePrice: "450" },
  { id: 16, name: "Designer Fashion Collection", image: move3, originalPrice: "3,199", salePrice: "450" },
  { id: 17, name: "New Trend Fashion Collection", image: move4, originalPrice: "3,199", salePrice: "450" },
  { id: 18, name: "Stylish Premium Collection", image: move5, originalPrice: "3,199", salePrice: "450" },
  { id: 19, name: "Exclusive Fashion Collection", image: move6, originalPrice: "3,199", salePrice: "450" },
  { id: 20, name: "Modern Designer Collection", image: move7, originalPrice: "3,199", salePrice: "450" },
];

const getPrice = (price) => Number(price.replace(/,/g, ""));

const demoColors = [
  ["#f8fafc", "#1e293b", "#ef4444"],
  ["#111827", "#d1d5db", "#3b82f6"],
  ["#fed7aa", "#fef3c7", "#f43f5e"],
  ["#ffffff", "#e5e7eb", "#fb923c"],
];

/* =========================================================
   GRID PRODUCT CARD
========================================================= */
const GridProductCard = ({
  product,
  isWishlisted,
  onWishlist,
  quantity,
  onAdd,
  onUpdateQty,
  onOpen,
}) => {
  const [selectedSize, setSelectedSize] = useState("S");
  const [justAdded, setJustAdded] = useState(false);

  const handleFirstAdd = (e) => {
    e.stopPropagation();
    setJustAdded(true);
    onAdd();
    setTimeout(() => setJustAdded(false), 750);
  };

  // Cursor move 
  const handleCardMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateY = ((x - centerX) / centerX) * 2;
    const rotateX = -((y - centerY) / centerY) * 2;

    card.style.setProperty("--rx", `${rotateX}deg`);
    card.style.setProperty("--ry", `${rotateY}deg`);
    card.style.setProperty("--mx", `${(x / rect.width) * 100}%`);
    card.style.setProperty("--my", `${(y / rect.height) * 100}%`);
  };

  const handleCardMouseLeave = (e) => {
    const card = e.currentTarget;
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
    card.style.setProperty("--mx", "50%");
    card.style.setProperty("--my", "50%");
  };

  return (
    <div
      className="product-card"
      onMouseMove={handleCardMouseMove}
      onMouseLeave={handleCardMouseLeave}
    >
      <div className="card-top">
        <div className="image-wrapper" onClick={onOpen}>
          {/* Main Image */}
          <img
            className="main-img"
            src={product.image}
            alt={product.name}
            loading="lazy"
          />

          {/* Second Image on Hover */}
          {product.secondImage && (
            <img
              className="hover-img"
              src={product.secondImage}
              alt={`${product.name} alternate`}
              loading="lazy"
            />
          )}

          {/* Heart Button */}
          <div
            className="heart-btn-position"
            onClick={(e) => e.stopPropagation()}
          >
            <HeartButton
              initialLiked={isWishlisted}
              onToggle={onWishlist}
            />
          </div>

          
         
        </div>
      </div>

      {/* PRODUCT INFO */}
      <div className="product-info">
        {/* Brand + Color Dots */}
        <div className="product-brand-row">
          <span className="brand-name">{product.brand}</span>
          <div className="color-dots">
            {product.colors.map((color, i) => (
              <span
                key={i}
                className="color-dot"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>

        <h3 className="product-title" title={product.name}>
          {product.name}
        </h3>

        <div className="product-rating">
          <span>★</span>
          <strong>{product.rating}</strong>
          <small>({product.reviewCount})</small>
        </div>

        <div className="price-row">
          <span className="sale-price">₹{product.salePrice}</span>
          <span className="original-price">₹{product.originalPrice}</span>
        </div>

        <div className="product-action">
          {justAdded ? (
            <button className="add-to-bag-btn is-adding" disabled>
              ✓ Added!
            </button>
          ) : quantity > 0 ? (
            <div className="qty-stepper">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onUpdateQty(quantity - 1);
                }}
              >
                −
              </button>
              <span>{quantity}</span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onUpdateQty(quantity + 1);
                }}
              >
                +
              </button>
            </div>
          ) : (
           <button className="add-to-bag-btn" onClick={handleFirstAdd}>
  <FaCartArrowDown /> Add to Cart
</button>
          )}
        </div>
      </div>
    </div>
  );
};
const getColumns = () => {
  if (window.innerWidth <= 768) return 2;
  if (window.innerWidth <= 1150) return 3;
  return 4;
};

const ProductCategories = () => {
  const [activeCategory, setActiveCategory] = useState("All");
 
  const { addToCart, setQuantity, getQuantity } = useCart();
 const {isWishlisted,toggleWishlist} = useWishlist();
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(10000);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedRating, setSelectedRating] = useState(0);
  const [selectedDiscount, setSelectedDiscount] = useState(0);
  const [sortBy, setSortBy] = useState("Popularity");
  const [gridView, setGridView] = useState(true);

  const [openSections, setOpenSections] = useState({
    category: true,
    price: true,
    brand: true,
    rating: true,
    discount: true,
  });

  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 12;
  const navigate = useNavigate();
  const [columns, setColumns] = useState(getColumns);

useEffect(() => {
  const onResize = () => setColumns(getColumns());
  window.addEventListener("resize", onResize);
  return () => window.removeEventListener("resize", onResize);
}, []);

  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const brands = ["Nike", "Adidas", "Samsung", "Apple", "Others"];

  const toggleSection = (section) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  
  const wishlistId = (id) => `cat-${id}`;

  const handleWishlist = (product) => {
    toggleWishlist({
      ...product,
      id: wishlistId(product.id),
      price: product.salePrice,
      oldPrice: product.originalPrice,
      reviews: product.reviewCount,
    });
  };

 
  const handleAddToBag = (product) => {
  addToCart({ ...product, id: wishlistId(product.id) });
};

const handleUpdateQty = (id, qty) => setQuantity(wishlistId(id), qty);

  const handleBrand = (brand) => {
    setSelectedBrands((prev) =>
      prev.includes(brand)
        ? prev.filter((item) => item !== brand)
        : [...prev, brand]
    );
  };

  const handleReset = () => {
    setActiveCategory("All");
    setMinPrice(0);
    setMaxPrice(10000);
    setSelectedBrands([]);
    setSelectedRating(0);
    setSelectedDiscount(0);
    setSortBy("Popularity");
  };

  const enrichedProducts = useMemo(
    () =>
      products.map((product, index) => ({
        ...product,
        secondImage: secondaryImages[index % secondaryImages.length],
        rating: [4.5, 4.6, 4.2, 4.8, 4.3][index % 5],
        reviewCount: 48 + ((index * 37) % 210),
        brand: brands[index % brands.length],
        category: "Fashion",
        colors: demoColors[index % demoColors.length],
      })),
    []
  );

  const visibleProducts = useMemo(() => {
    let result = [...enrichedProducts];

    if (activeCategory !== "All") {
      result = result.filter((product) => product.category === activeCategory);
    }

    result = result.filter((product) => {
      const price = getPrice(product.salePrice);
      const original = getPrice(product.originalPrice);
      const discount = ((original - price) / original) * 100;

      return (
        price >= minPrice &&
        price <= maxPrice &&
        product.rating >= selectedRating &&
        (selectedBrands.length === 0 ||
          selectedBrands.includes(product.brand)) &&
        (selectedDiscount === 0 || discount >= selectedDiscount)
      );
    });

    if (sortBy === "Price Low to High") {
      result.sort((a, b) => getPrice(a.salePrice) - getPrice(b.salePrice));
    }
    if (sortBy === "Price High to Low") {
      result.sort((a, b) => getPrice(b.salePrice) - getPrice(a.salePrice));
    }
    if (sortBy === "Newest") {
      result.reverse();
    }

    return result;
  }, [
    enrichedProducts,
    activeCategory,
    minPrice,
    maxPrice,
    selectedBrands,
    selectedRating,
    selectedDiscount,
    sortBy,
  ]);

  useEffect(() => {
    setCurrentPage(1);
  }, [
    activeCategory,
    minPrice,
    maxPrice,
    selectedBrands,
    selectedRating,
    selectedDiscount,
    sortBy,
  ]);

  const totalPages = Math.ceil(visibleProducts.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const pageProducts = visibleProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const firstPage = Math.max(1, Math.min(currentPage - 1, totalPages - 2));
  const pageNumbers = [firstPage, firstPage + 1, firstPage + 2].filter(
    (page) => page <= totalPages
  );

  const goToPage = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
 
const bannerAfter = Math.min(gridView ? columns * 2 : 2, pageProducts.length);

  return (
    <>
      <Header />
 <div className="promo-banner">
  <div className="promo-inner">
    <img src={tag} alt="" />
    <div className="promo-text">
      <span>NEW SEASON COLLECTION</span>
      <h2>Upgrade Your <b>Everyday Style</b></h2>
      <p>Fashion, Accessories & Gadgets, all in one place</p>
    </div>
    {/* <button
      type="button"
      onClick={() =>
        document.querySelector(".main-container")?.scrollIntoView({ behavior: "smooth" })
      }
    >
      Shop Now →
    </button> */}
  </div>
</div>

      <div className="ensemble-page">
        {/* CATEGORY NAVIGATION */}
        <div className="all-category-nav">
          {categories.map((category) => (
            <button
              key={category.name}
              className={`all-category-item ${
                activeCategory === category.name ? "active" : ""
              }`}
              onClick={() => setActiveCategory(category.name)}
            >
              <span className="category-icon">
                <img src={category.icon} alt="" />
              </span>
              <span>{category.name}</span>
            </button>
          ))}
        </div>

        {/* MAIN LAYOUT */}
        <div className="main-container">
          <button
            className="mobile-filter-btn"
            onClick={() => setShowMobileFilters(!showMobileFilters)}
          >
            ⚙ Filter Products
          </button>

          {/* SIDEBAR */}
          <aside
            className={`sidebar ${
              showMobileFilters ? "mobile-filter-open" : ""
            }`}
          >
            <div className="fp">
              <div className="filter-title">
                <span>☰ Filter Products</span>
                <button onClick={handleReset}>Clear All</button>
              </div>

              <section className="fp-section">
                <button
                  className="fp-heading"
                  onClick={() => toggleSection("category")}
                >
                  Category
                  <span>{openSections.category ? <FaCaretDown /> : <FaSortUp />}</span>
                </button>
                {openSections.category && (
                  <div className="fp-options">
                    {categories.slice(1, 7).map((item) => (
                      <label className="fp-check" key={item.name}>
                        <input
                          type="checkbox"
                          checked={activeCategory === item.name}
                          onChange={() =>
                            setActiveCategory(
                              activeCategory === item.name ? "All" : item.name
                            )
                          }
                        />
                        <span>{item.name}</span>
                      </label>
                    ))}
                  </div>
                )}
              </section>

              <section className="fp-section">
                <button
                  className="fp-heading"
                  onClick={() => toggleSection("price")}
                >
                  Price Range
                  <span>{openSections.price ? <FaCaretDown /> : <FaSortUp />}</span>
                </button>
                {openSections.price && (
                  <div className="price-range">
                    <input
                      type="range"
                      min="0"
                      max="10000"
                      step="100"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(Number(e.target.value))}
                    />
                    <div className="price-values">
                      <span>₹{minPrice}</span>
                      <span>₹{maxPrice}</span>
                    </div>
                  </div>
                )}
              </section>

              <section className="fp-section">
                <button
                  className="fp-heading"
                  onClick={() => toggleSection("brand")}
                >
                  Brand
                  <span>{openSections.brand ? <FaCaretDown /> : <FaSortUp />}</span>
                </button>
                {openSections.brand && (
                  <div className="fp-options">
                    {brands.map((brand) => (
                      <label className="fp-check" key={brand}>
                        <input
                          type="checkbox"
                          checked={selectedBrands.includes(brand)}
                          onChange={() => handleBrand(brand)}
                        />
                        <span>{brand}</span>
                      </label>
                    ))}
                  </div>
                )}
              </section>

              <section className="fp-section">
                <button
                  className="fp-heading"
                  onClick={() => toggleSection("rating")}
                >
                  Rating
                  <span>{openSections.rating ? <FaCaretDown /> : <FaSortUp />}</span>
                </button>
                {openSections.rating && (
                  <div className="fp-options">
                    {[4, 3, 2].map((rating) => (
                      <label className="fp-check" key={rating}>
                        <input
                          type="radio"
                          name="rating"
                          checked={selectedRating === rating}
                          onChange={() => setSelectedRating(rating)}
                        />
                        <span className="rating-stars">
                          {"★".repeat(rating)}
                          <span className="rating-off">
                            {"★".repeat(5 - rating)}
                          </span>{" "}
                          & Up
                        </span>
                      </label>
                    ))}
                  </div>
                )}
              </section>

              <section className="fp-section">
                <button
                  className="fp-heading"
                  onClick={() => toggleSection("discount")}
                >
                  Discount
                  <span>{openSections.discount ? <FaCaretDown /> : <FaSortUp />}</span>
                </button>
                {openSections.discount && (
                  <div className="fp-options">
                    {[10, 30, 50].map((discount) => (
                      <label className="fp-check" key={discount}>
                        <input
                          type="radio"
                          name="discount"
                          checked={selectedDiscount === discount}
                          onChange={() => setSelectedDiscount(discount)}
                        />
                        <span>{discount}% or more</span>
                      </label>
                    ))}
                  </div>
                )}
              </section>

              <button
                className="fp-apply"
                onClick={() => setShowMobileFilters(false)}
              >
                Apply Filters
              </button>
              <button className="fp-reset" onClick={handleReset}>
                Reset Filters
              </button>
            </div>
          </aside>

          {/* RIGHT CONTENT */}
          <main className="content-area">
            <div className="filter-bar">
              <div className="filter-left">
                <span className="product-count">
                  Showing{" "}
                  <strong>
                    {visibleProducts.length ? startIndex + 1 : 0}–
                    {startIndex + pageProducts.length}
                  </strong>{" "}
                  of <strong>{visibleProducts.length}</strong> products
                </span>
              </div>

              <div className="filter-right">
                <div className="sort-by">
                  <span className="sort-label">Sort by:</span>
                  <select
                    className="sort-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option>Popularity</option>
                    <option>Newest</option>
                    <option>Price Low to High</option>
                    <option>Price High to Low</option>
                  </select>
                </div>

                <button
                  className={`view-btn ${gridView ? "active" : ""}`}
                  onClick={() => setGridView(true)}
                  aria-label="Grid view"
                >
                  ▦
                </button>
                <button
                  className={`view-btn ${!gridView ? "active" : ""}`}
                  onClick={() => setGridView(false)}
                  aria-label="List view"
                >
                  ☰
                </button>
              </div>
            </div>

            {/* PRODUCT GRID */}
            <div className={`product-grid ${!gridView ? "list-view" : ""}`}>
              {visibleProducts.length === 0 && (
                <div className="no-products">
                  <span>🛍️</span>
                  <h3>No Products Found</h3>
                  <p>Try changing your filters.</p>
                  <button onClick={handleReset}>Clear Filters</button>
                </div>
              )}

             {pageProducts.map((product, index) => {
  const liked = isWishlisted(wishlistId(product.id));
  const quantity = getQuantity(wishlistId(product.id));

  return (
    <React.Fragment key={product.id}>
      {gridView ? (
        <GridProductCard
          product={product}
          isWishlisted={liked}
          onWishlist={() => handleWishlist(product)}
          quantity={quantity}
          onAdd={() => handleAddToBag(product)}
          onUpdateQty={(qty) => handleUpdateQty(product.id, qty)}
          onOpen={() => navigate("/productdetails")}
        />
      ) : (
        <ListCard
          index={index}
          product={product}
          isWishlisted={liked}
          isAdded={quantity > 0}
          onWishlist={() => handleWishlist(product)}
          onAdd={() => handleAddToBag(product)}
          isOpen={() => navigate("/productdetails")}
        />
      )}

    {index === (currentPage === 2 ? Math.min(gridView ? columns : 2, pageProducts.length) : bannerAfter) - 1 && (
  <div className="grid-banner">
    {currentPage === 2 ? (
      <TrendingShowcase
        heroImage={move1}
        products={enrichedProducts.slice(0, 8)}
        isLiked={(p) => isWishlisted(wishlistId(p.id))}
        getQty={(p) => getQuantity(wishlistId(p.id))}
        onWishlist={handleWishlist}
        onAdd={handleAddToBag}
        onUpdateQty={(p, qty) => handleUpdateQty(p.id, qty)}
        onOpen={() => navigate("/productdetails")}
        onExplore={() => navigate("/productdetails")}
      />
    ) : (
      <EShopBanner />
    )}
  </div>
)}
    </React.Fragment>
  );
})}
            </div>

            {totalPages > 1 && (
              <div className="pagination">
                {pageNumbers.map((page) => (
                  <button
                    key={page}
                    className={`page-btn ${currentPage === page ? "active" : ""}`}
                    onClick={() => goToPage(page)}
                  >
                    {page}
                  </button>
                ))}
                {firstPage + 2 < totalPages && (
                  <span className="page-dots">•••</span>
                )}
                <button
                  className="page-btn next"
                  disabled={currentPage === totalPages}
                  onClick={() => goToPage(currentPage + 1)}
                >
                  Next →
                </button>
              </div>
            )}
          </main>
        </div>

        <button
          className="back-to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <FaArrowUp />
        </button>
      </div>

      <div className="cat-page"></div>
      
      <Footer />
    </>
  );
};

export default ProductCategories;