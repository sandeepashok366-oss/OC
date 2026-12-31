import React from "react";
import "./ListCard.css";
import {
  FaStar, FaTshirt, FaShieldAlt, FaTruck,
  FaGem, FaArrowDown, FaShoppingCart, FaChevronRight,
} from "react-icons/fa";

const listThemes = [
  { key: "blue",   badge: "",
    tags: [[FaTshirt, ""], [FaShieldAlt, "Premium Quality"], [FaTruck, "Free Delivery"]] },
  { key: "orange", badge: "",
    tags: [[FaTshirt, ""], [FaGem, "Best Quality"], [FaTruck, "Fast Shipping"]] },
  { key: "purple", badge: "",
    tags: [[FaTshirt, "Stylish Fit"], [FaGem, "Premium Fabric"], [FaTruck, "Free Shipping"]] },
];

const getPrice = (price) => Number(price.replace(/,/g, ""));

const ListCard = ({ product, index, isWishlisted, isAdded, onWishlist, onAdd, onOpen, isOpen }) => {
  const { key, tags } = listThemes[index % listThemes.length];
  const original = getPrice(product.originalPrice);
  const discount = Math.round(((original - getPrice(product.salePrice)) / original) * 100);
  
  const handleOpen = onOpen || isOpen;

  return (
    <div className={`list-card ${key}`}>
      <div className={`list-image ${product.secondImage ? "has-hover" : ""}`}>
        <img
          className="list-main-img"
          src={product.image}
          alt={product.name}
          loading="lazy"
          onClick={handleOpen}
        />

       
        {product.secondImage && (
          <img
            className="list-hover-img"
            src={product.secondImage}
            alt={`${product.name} alternate`}
            loading="lazy"
            onClick={handleOpen}
          />
        )}

        <button type="button" className="list-heart" aria-label="Toggle wishlist" onClick={onWishlist}>
          <svg width="18" height="18" viewBox="0 0 24 24" strokeWidth="2.2"
            fill={isWishlisted ? "#ff4b62" : "none"}
            stroke={isWishlisted ? "#ff4b62" : "#0b1f8f"}>
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
          </svg>
        </button>
      </div>

      <div className="list-info">
        <h3 className="list-title">{product.name}</h3>
        <div className="list-rating">
          <FaStar /> <strong>{product.rating}</strong> <small>(Reviews)</small>
        </div>
        {/* <div className="list-tags">
          {tags.map(([Icon, text]) => (
            <span key={text}><Icon /> {text}</span>
          ))}
        </div> */}
      </div>

      <div className="list-price">
        <strong>₹{product.salePrice}</strong>
        <div>
          <del>₹{product.originalPrice}</del>
          {/* <span className="list-off"><FaArrowDown /> {discount}% OFF</span> */}
        </div>
      </div>

      <button type="button" className="list-cart" onClick={onAdd}>
        <FaShoppingCart /> {isAdded ? "Added" : "Add to Cart"}
        <span><FaChevronRight /></span>
      </button>
    </div>
  );
};

export default ListCard;