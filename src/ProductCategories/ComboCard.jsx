import React, { useState } from "react";
import { FaCartArrowDown, FaHeart, FaRegHeart, FaPlus } from "react-icons/fa";
import tee from "../assets/AllProduct/TshirtA.png";
import chinos from "../assets/AllProduct/PantA.png";
import useCart from "../Custom/useCart";
import { useWishlist } from "../Custom/WishlistContext";
import "./ComboCard.css";

const COMBO = {
  id: "combo-weekend",
  name: "Weekend Casual Set",
  price: 1499,
  mrp: 1999,
  items: [
    { name: "Navy Cotton Tee", image: tee, sizes: ["S", "M", "L", "XL"], size: "M" },
    { name: "Khaki Chino Pants", image: chinos, sizes: ["30", "32", "34", "36"], size: "32" },
  ],
};
const save = COMBO.mrp - COMBO.price;
const percent = Math.round((save / COMBO.mrp) * 100);
const inr = (n) => n.toLocaleString("en-IN");

const ComboCard = () => {
  const [sizes, setSizes] = useState(() => COMBO.items.map((i) => i.size));
  const { addToCart, setQuantity, getQuantity } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  // Har size combination cart me alag item banega
  const cartId = `${COMBO.id}-${sizes.join("-")}`;
  const qty = getQuantity(cartId);
  const saved = isWishlisted(COMBO.id);

  const item = {
    name: `${COMBO.name} (${sizes.join(" / ")})`,
    image: COMBO.items[0].image,
    salePrice: inr(COMBO.price),
    originalPrice: inr(COMBO.mrp),
    price: inr(COMBO.price),
    oldPrice: inr(COMBO.mrp),
  };

  return (
    <article className="combo">
      <p className="combo-kicker">Shop the combo, save {percent}%</p>
      <h3 className="combo-title">🔥 Bestseller combo: {COMBO.name}</h3>

      <div className="combo-body">
        <div className="combo-stack">
          {COMBO.items.map((p, i) => (
            <figure key={p.name}>
              <img src={p.image} alt={p.name} loading="lazy" />
              <figcaption>{p.name}</figcaption>
              {i === 0 && <FaPlus className="combo-plus" aria-hidden="true" />}
            </figure>
          ))}
        </div>

        <div className="combo-info">
          <div className="combo-sizes">
            <span>Size:</span>
            {COMBO.items.map((p, i) => (
              <select
                key={p.name}
                aria-label={`${p.name} size`}
                value={sizes[i]}
                onChange={(e) =>
                  setSizes((s) => s.map((v, j) => (j === i ? e.target.value : v)))
                }
              >
                {p.sizes.map((s) => <option key={s}>{s}</option>)}
              </select>
            ))}
          </div>
          <span className="combo-label">Combo price</span>
          <strong className="combo-price">₹{inr(COMBO.price)}</strong>
          <div className="combo-save">
            <s>₹{inr(COMBO.mrp)}</s> alag se <b>Save ₹{inr(save)}</b>
          </div>
        </div>
      </div>

      <div className="combo-actions">
        {qty > 0 ? (
          <div className="combo-qty">
            <button type="button" aria-label="Remove one" onClick={() => setQuantity(cartId, qty - 1)}>−</button>
            <span>{qty} pair in cart</span>
            <button type="button" aria-label="Add one" onClick={() => setQuantity(cartId, qty + 1)}>+</button>
          </div>
        ) : (
          <button type="button" className="combo-add" onClick={() => addToCart({ ...item, id: cartId })}>
            Add Pair to Cart <FaCartArrowDown />
          </button>
        )}
        <button
          type="button"
          className="combo-wish"
          aria-pressed={saved}
          onClick={() => toggleWishlist({ ...item, id: COMBO.id })}
        >
          {saved ? <FaHeart /> : <FaRegHeart />} {saved ? "Saved" : "Save Set"}
        </button>
      </div>
    </article>
  );
};

export default React.memo(ComboCard);