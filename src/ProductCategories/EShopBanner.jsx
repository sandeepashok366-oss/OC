import { useEffect, useState } from "react";
import "./EShopBanner.css";

import BannerBg from "../assets/greenShirt.png";
import GreenShirtEm from "../assets/greenShirtEm.png";
import WhiteShirt from "../assets/WhiteShirtT.png";
import BlueShirt from "../assets/BlueShirt.png";

// greenShirt.png ab background hai, isliye shirts list me nahi hai
const shirts = [WhiteShirt, BlueShirt, GreenShirtEm];

export default function EShopBanner({ onShopClick }) {
  const [activeShirt, setActiveShirt] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveShirt((prev) => (prev + 1) % shirts.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="eb-wrap">
      <section className="eb">
        <img
          className="eb-bg"
          src={BannerBg}
          alt="Premium Shirts. Upgrade your style with premium shirts. 100% cotton, super comfort, premium quality."
        />

        <button type="button" className="eb-btn" onClick={onShopClick}>
          Shop Now →
        </button>

        {/* White circle aur podium wali jagah */}
        <div className="eb-shirt-stage">
          {shirts.map((shirt, index) => (
            <img
              key={index}
              src={shirt}
              alt={activeShirt === index ? "Premium shirt" : ""}
              className={`eb-shirt ${activeShirt === index ? "active" : ""}`}
            />
          ))}
        </div>
      </section>
    </div>
  );
}