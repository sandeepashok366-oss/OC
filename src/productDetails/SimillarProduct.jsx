import React, { useRef, useState } from "react";
import "./SimillarProduct.css";
import Bag from "../assets/Categories/Bags.png";
import Beauty from "../assets/Categories/Beauty.png";
import Electronic from "../assets/Categories/Electronic.png";
import Fashion from "../assets/Categories/Fashion.png";
import Groiceries from "../assets/Categories/Groiceries.png";
import Kitchen from "../assets/Categories/Kitchen.png";
import Sports from "../assets/Categories/Sports.png";
import Toys from "../assets/Categories/Toys.png";
import { CiHeart } from "react-icons/ci";
import {
  IoHeart,
  IoShareOutline,
  IoChevronBack,
  IoChevronForward,
  IoCartOutline,
  IoCheckmark,
} from "react-icons/io5";
import similerProduct from "../assets/SimilerProduct1.png";
import HeartButton from "../Custom/HeartButton";
import useCart from "../Custom/useCart";
import {useNavigate} from "react-router-dom"
const ProductData = [
  { name: "Toys", image: Toys, price: 2100 },
  { name: "Fashion", image: Fashion, price: 2200 },
  { name: "Groceries", image: Groiceries, price: 100 },
  { name: "Kitchen", image: Kitchen, price: 1100 },
  { name: "Sports", image: Sports, price: 1020 },
  { name: "Bags", image: Bag, price: 1900 },
  { name: "Beauty", image: Beauty, price: 1300 },
  { name: "Electronic", image: Electronic, price: 1560 },
];

function SimillarProduct() {
  const moveRef = useRef(null);
  const [liked, setLiked] = useState({});
  const [added, setAdded] = useState({});
  const {addToCart} = useCart();
  const navigate = useNavigate();
  const move = (dir) => {
    const el = moveRef.current;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  const toggleLike = (name) =>
    setLiked((prev) => ({ ...prev, [name]: !prev[name] }));


  const share = async (name) => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: name, url });
      } else {
        await navigator.clipboard.writeText(url);
        alert("Link share");
      }
    } catch {
      
    }
  };

  return (
    <section className="sp-section">
      <div className="sp-head">
        <h2 className="sp-title">
          <img src={similerProduct} alt="" className="similer-product-img" />
          Similar Products
        </h2>

        <div className="sp-arrows">
          <button type="button" onClick={() => move(-1)} aria-label="Previous">
            <IoChevronBack />
          </button>
          <button type="button" onClick={() => move(1)} aria-label="Next">
            <IoChevronForward />
          </button>
        </div>
      </div>

      <div className="sp-row" ref={moveRef}>
        {ProductData.map((p) => (
          <article className="sp-card" key={p.name}>
            <div className="sp-img-box">
              <img src={p.image} alt={p.name} onClick={() => navigate("/productdetails")} />

              <div className="sp-icons">
                <button
                  type="button"
                  className={liked[p.name] ? "liked" : ""}
                  onClick={() => toggleLike(p.name)}
                  aria-label={`Wishlist ${p.name}`}
                >
                  {liked[p.name] ? <IoHeart /> : <HeartButton/>}
                </button>
                <button type="button" onClick={() => share(p.name)} aria-label={`Share ${p.name}`}>
                  <IoShareOutline />
                </button>
              </div>
            </div>

            <h3>{p.name}</h3>

            <div className="sp-bottom">
              <p>₹{p.price.toLocaleString("en-IN")}</p>
             <button
  type="button"
  className={`sp-cart ${added[p.name] ? "added" : ""}`}
  onClick={() => {
    addToCart({
      id: p.name,
      name: p.name,
      image: p.image,
      price: p.price,
      oldPrice: p.price,
    });

    setAdded((prev) => ({ ...prev, [p.name]: true }));

    setTimeout(() => {
      setAdded((prev) => ({ ...prev, [p.name]: false }));
    }, 1500);
  }}
  aria-label={`Add ${p.name} to cart`}
>
  {added[p.name] ? <IoCheckmark /> : <IoCartOutline />}
</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default SimillarProduct;