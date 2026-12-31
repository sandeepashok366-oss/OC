import { useEffect, useRef, useState } from "react";
import { CgProfile } from "react-icons/cg";
import { CiHeart, CiSearch } from "react-icons/ci";

import { Link, useNavigate } from "react-router-dom";
import {
  MdOutlineClear,
  MdMenu,
  MdClose,
  MdSearch,
  MdDragIndicator,
} from "react-icons/md";
import { IoHome } from "react-icons/io5";
import { FaShoppingCart, FaCartArrowDown } from "react-icons/fa";
import "./Header.css";
import AuthPage from "../RegisterPage/AuthPage";
import {useWishlist} from "../Custom/WishlistContext";
const fphNavLinks = [
  { name: "Category", href: "#category" },
  { name: "Brands", href: "#brands" },
  { name: "Luxe", href: "#luxe" },
  { name: "Men's Wear", href: "#men" },
  { name: "Women", href: "#women" },
  { name: "Kids", href: "#kids" },
];

import useCart from "../Custom/useCart";
const fphSearchSlide = [
  "Search for a stylish coffee cup!",
  "Find your favourite travel mug!",
  "Explore beautiful dinner plate sets!",
  "Shop the latest winter shirt!",
];


const TYPE_BY = "";

export default function Header() {
  
  const [search, setSearch] = useState("");
  const [typedText, setTypedText] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("home");
const [openAuthModel, setOpenAuthModel] = useState(false);
const {cartCount}= useCart();
  const headerRef = useRef(null);
  const searchInputRef = useRef(null);
  const navigate = useNavigate();
 const {wishlist} = useWishlist();
  
  useEffect(() => {
    let sentence = 0;
    let count = 0;
    let deleting = false;
    let timer;

    const tick = () => {
      const parts = fphSearchSlide[sentence].split(TYPE_BY);
      count += deleting ? -1 : 1;
      setTypedText(parts.slice(0, count).join(TYPE_BY));

      let delay = deleting ? 40 : 80;

      if (!deleting && count === parts.length) {
        deleting = true;
        delay = 1500; 
      } else if (deleting && count === 0) {
        deleting = false;
        sentence = (sentence + 1) % fphSearchSlide.length;
        delay = 400;
      }

      timer = setTimeout(tick, delay);
    };

    timer = setTimeout(tick, 300);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    const update = () => {
      el.classList.toggle("fph-header--scrolled", window.scrollY > 0);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    const closeAll = () => setMenuOpen(false);

    const onOutside = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        closeAll();
      }
    };

    const onKey = (event) => {
      if (event.key === "Escape") closeAll();
    };

    document.addEventListener("mousedown", onOutside);
    document.addEventListener("touchstart", onOutside, { passive: true });
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("touchstart", onOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const toggleMenu = () => setMenuOpen((prev) => !prev);

  return (
    <>
      <header ref={headerRef} className="fph-header">
        <div className="fph-pill">
          {/* LEFT: hamburger + logo + nav */}
          <div className="fph-left">
            <button
              type="button"
              className="fph-action-btn fph-menu-btn"
              onClick={toggleMenu}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="fph-menu-panel"
            >
              {menuOpen ? <MdClose /> : <MdMenu />}
            </button>

            <div onClick={() => navigate("/")} className="fph-logo">
              <h2 className="fph-logo-text">
                Demo<span>Shop</span>
              </h2>
            </div>

            <nav className="fph-center-nav" aria-label="Primary Navigation Left">
              {fphNavLinks.slice(0, 3).map((link) => (
                <a key={link.name} href={link.href} className="fph-nav-link">
                  {link.name}
                </a>
              ))}
            </nav>
          </div>

          {/* SEARCH */}
          <div className="fph-search-box">
           
            <input
              ref={searchInputRef}
              type="text"
              value={search}
              placeholder={typedText}
              onChange={(event) => setSearch(event.target.value)}
              className="fph-search-input"
              aria-label="Search products"
            />
            {search && (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  searchInputRef.current?.focus();
                }}
                className="fph-search-clear"
                aria-label="Clear search"
              >
                <MdOutlineClear />
              </button>
            )}
             <CiSearch className="fph-search-icon" />
          </div>

          
          <div className="fph-right">
            <nav className="fph-center-nav" aria-label="Primary Navigation Right">
              {fphNavLinks.slice(3).map((link) => (
                <a key={link.name} href={link.href} className="fph-nav-link">
                  {link.name}
                </a>
              ))}
            </nav>

            <ul className="fph-actions">
              <li>
                <button type="button" title="Profile" className="fph-action-btn" onClick={()=>setOpenAuthModel(true)}>
                  <CgProfile />
                </button>
              </li>
              <li>
                <button type="button" title="Wishlist" className="fph-action-btn">
                  <CiHeart onClick = {()=>navigate("/wish-list")} />
                  <span className="fph-badge">{wishlist.length > 0 && wishlist.length}</span>
                </button>
              </li>
             <li>
  <Link
    to="/addtocart"
    title="Cart"
    aria-label={`Cart, ${cartCount} items`}
    className="fph-action-btn fph-cart-link"
  >
    <FaShoppingCart />

    {cartCount > 0 && (
      <span className="fph-badge">
        {cartCount}
      </span>
    )}
  </Link>
</li>
            </ul>
          </div>

          {/* MENU PANEL (tablet + mobile) */}
          <div
            id="fph-menu-panel"
            className={`fph-panel fph-menu-panel ${
              menuOpen ? "fph-menu-panel--open" : ""
            }`}
          >
            <nav className="fph-menu-links" aria-label="Mobile Navigation">
              {fphNavLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="fph-menu-link"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* BOTTOM TABS (mobile only) */}
      <nav className="fph-bottom-tabs" aria-label="Bottom navigation">
        <button
          type="button"
          className={`fph-bottom-tab ${
            activeTab === "home" ? "fph-bottom-tab--active" : ""
          }`}
          onClick={() => {
            setActiveTab("home");
            navigate("/");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <IoHome />
          <span>Home</span>
        </button>

        <button
          type="button"
          className={`fph-bottom-tab ${
            activeTab === "category" ? "fph-bottom-tab--active" : ""
          }`}
          onClick={() => {
            setActiveTab("category");
            window.location.hash = "category";
          }}
        >
          <MdDragIndicator />
          <span>Category</span>
        </button>

        <button
          type="button"
          className={`fph-bottom-tab ${
            activeTab === "search" ? "fph-bottom-tab--active" : ""
          }`}
          onClick={() => {
            setActiveTab("search");
            window.scrollTo({ top: 0, behavior: "smooth" });
            setTimeout(() => searchInputRef.current?.focus(), 250);
          }}
        >
          <MdSearch />
          <span>Search</span>
        </button>

        <button
          type="button"
          className={`fph-bottom-tab ${
            activeTab === "wishlist" ? "fph-bottom-tab--active" : ""
          }`}
          onClick={() => setActiveTab("wishlist")}
        >
          <CiHeart onClick={()=>navigate("/wish-list")} />
          <span>Wishlist</span>
        </button>

        <button
          type="button"
          className={`fph-bottom-tab ${
            activeTab === "cart" ? "fph-bottom-tab--active" : ""
          }`}
          onClick={() => {
            setActiveTab("cart");
            navigate("/addtocart");
          }}
        >
          <span className="fph-bottom-tab-icon">
            <FaCartArrowDown />
           
          </span>
          <span>Cart</span>
        </button>
      </nav>

      {openAuthModel && (
        <AuthPage isModal onClose={()=>setOpenAuthModel(false)}/>
      )}
    </>
  );
}

