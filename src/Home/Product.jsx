import React, { useEffect, useRef, useState } from "react";
import { FaBookOpen } from "react-icons/fa";
import { IoDiamondSharp } from "react-icons/io5";
import {
  FaFire,
  
  FaHome,
  FaSpa,
  FaDumbbell,
  FaGift,
  FaRegHeart,
  FaHeart,
  FaShareAlt,
  FaShoppingBag,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

import treding1 from "../assets/trendin11.webp";
import treding2 from "../assets/trending1.webp";
import trending3 from "../assets/trending2.webp";
import trending4 from "../assets/trending3.webp";
import trending5 from "../assets/trending7.webp";
import jacket from "../assets/jacket.webp";
import jeans from "../assets/jeans.webp";
import lipbam from "../assets/lipbam.webp";
import "./Product.css";
import jewel1 from "../assets/jewellry/jewel1.webp";
import jewel2 from "../assets/jewellry/jewel2.webp";
import jewel3 from "../assets/jewellry/jewel3.webp";
import jewel4 from "../assets/jewellry/jewel4.webp";
import jewel5 from "../assets/jewellry/jewel5.webp";



import novel1 from "../assets/novels/novel1.jpg";
import novel2 from "../assets/novels/novel2.jpg";
import novel3 from "../assets/novels/novel3.webp";
import novel4 from "../assets/novels/novel4.jpg";
import novel5 from "../assets/novels/novel5.webp";



import dumbell1 from "../assets/sports/dumbell.avif";
import dumbell2 from "../assets/sports/dumbell2.jpg";
import dumbell3 from "../assets/sports/dumbell3.avif";
import dumbell4 from "../assets/sports/dumbell4.avif";
import dumbell5 from "../assets/sports/dumbell5.webp";



import kid1 from "../assets/kids/kids.webp";
import kid2 from "../assets/kids/kids2.jpg";
import kid3 from "../assets/kids/kids3.jpg";
import kid4 from "../assets/kids/kids4.jpg";
import kid5 from "../assets/kids/kids5.jpg";

import BeautyS1 from "../assets/BeautyS/beautyS1.jpg";
import BeautyS2 from "../assets/BeautyS/beautyS2.avif";
import BeautyS3 from "../assets/BeautyS/beautyS3.webp";
import BeautyS4 from "../assets/BeautyS/beautyS4.jpg";
import BeautyS5 from "../assets/BeautyS/beautyS5.png";
import { useNavigate } from "react-router-dom";



const productData = [
  {
    id: 1,
    product: treding1,
    title: "Premium Sneakers",
    description: "Modern style with everyday comfort.",
    price: 2499,
  },
  {
    id: 2,
    product: treding2,
    title: "Luxury Accessories",
    description: "Elegant details for your daily look.",
    price: 1899,
  },
  {
    id: 3,
    product: trending3,
    title: "Designer Collection",
    description: "Discover a fresh and stylish look.",
    price: 3299,
  },
  {
    id: 4,
    product: trending4,
    title: "Exclusive Essentials",
    description: "Premium quality made for you.",
    price: 1599,
  },
  {
    id: 5,
    product: trending5,
    title: "Signature Series",
    description: "Crafted for comfort and lasting style.",
    price: 2099,
  },
  {
    id: 6,
    product: jacket,
    title: "jacket Series",
    description: "Crafted for comfort and lasting style.",
    price: 2099,
  },
  {
    id: 7,
    product: jeans,
    title: "jeans Series",
    description: "Crafted for comfort and lasting style.",
    price: 2099,
  },
  {
    id: 8,
    product: lipbam,
    title: "lipbam Series",
    description: "Crafted for comfort and lasting style.",
    price: 2099,
  },
];

const categories = [
  { name: "Novel", icon: <FaBookOpen /> },
  { name: "Jewellry", icon: <IoDiamondSharp /> },
  { name: "Beauty", icon: <FaSpa /> },
  { name: "Sports", icon: <FaDumbbell /> },
  { name: "Kids", icon: <FaGift /> },
];



const PARTICLE_COLORS = [
  [185, 138, 85],
  [214, 170, 120],
  [249, 115, 22],
  [255, 255, 255],
];

function makeSprite(rgb, ring) {
  const size = 64;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d");
  const [r, gr, b] = rgb;
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);

  if (ring) {
    grad.addColorStop(0, `rgba(${r},${gr},${b},0.06)`);
    grad.addColorStop(0.7, `rgba(${r},${gr},${b},0.14)`);
    grad.addColorStop(0.92, `rgba(${r},${gr},${b},0.9)`);
    grad.addColorStop(1, `rgba(${r},${gr},${b},0)`);
  } else {
    grad.addColorStop(0, `rgba(${r},${gr},${b},1)`);
    grad.addColorStop(0.45, `rgba(${r},${gr},${b},0.55)`);
    grad.addColorStop(1, `rgba(${r},${gr},${b},0)`);
  }

  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return c;
}

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

function ParticleField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext("2d");
    const parent = canvas.parentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const COUNT = window.innerWidth < 600 ? 38 : 70;
    const ROTATE_SPEED = 0.15;
    const CAMERA = 2.6;
    const SPREAD = 0.42;

    const sprites = PARTICLE_COLORS.flatMap((rgb) => [
      makeSprite(rgb, false),
      makeSprite(rgb, true),
    ]);

    const particles = Array.from({ length: COUNT }, () => ({
      a: Math.random() * Math.PI * 2,
      r: 0.25 + Math.random() * 0.85,
      y: Math.random() * 2.6 - 1.3,
      size: 4 + Math.random() * 10,
      rise: 0.03 + Math.random() * 0.07,
      swayAmp: 0.02 + Math.random() * 0.05,
      swayFreq: 0.4 + Math.random() * 0.8,
      phase: Math.random() * Math.PI * 2,
      spin: 0.7 + Math.random() * 0.8,
      sprite: sprites[Math.floor(Math.random() * sprites.length)],
    }));

    let w = 0;
    let h = 0;
    let dpr = 1;
    let t = 0;
    let last = 0;
    let raf = 0;

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    };

    const render = (dt) => {
      t += dt;
      const rot = t * ROTATE_SPEED;
      const tilt = 0.22 + Math.sin(t * 0.1) * 0.1;
      const cosT = Math.cos(tilt);
      const sinT = Math.sin(tilt);
      const cx = w / 2;
      const cy = h / 2;
      const items = [];

      for (const p of particles) {
        p.y -= p.rise * dt;
        if (p.y < -1.3) p.y = 1.3;

        const bob = Math.sin(t * p.swayFreq + p.phase) * p.swayAmp;
        const rr = p.r + Math.cos(t * p.swayFreq * 0.7 + p.phase) * 0.04;
        const ang = p.a + rot * p.spin;

        const x3 = rr * Math.cos(ang);
        const z0 = rr * Math.sin(ang);
        const y0 = p.y + bob;
        const y3 = y0 * cosT - z0 * sinT;
        const z3 = y0 * sinT + z0 * cosT;

        const scale = CAMERA / (CAMERA + z3);
        const edgeFade = clamp((1.3 - Math.abs(p.y)) / 0.3, 0, 1);

        items.push({
          z: z3,
          sprite: p.sprite,
          x: (cx + x3 * scale * w * SPREAD) * dpr,
          y: (cy + y3 * scale * h * SPREAD) * dpr,
          size: p.size * scale * dpr,
          alpha: clamp((scale - 0.6) / 1.0, 0.2, 1) * edgeFade * 0.85,
        });
      }

      items.sort((a, b) => b.z - a.z);

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const it of items) {
        ctx.globalAlpha = it.alpha;
        ctx.drawImage(
          it.sprite,
          it.x - it.size / 2,
          it.y - it.size / 2,
          it.size,
          it.size
        );
      }
      ctx.globalAlpha = 1;
    };

    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      render(dt);
    };

    const start = () => {
      if (raf || reduceMotion) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    resize();
    render(0);

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reduceMotion) render(0);
    });
    resizeObserver.observe(parent);

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) start();
      else stop();
    });
    visibilityObserver.observe(parent);

    return () => {
      stop();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="feat-particles" aria-hidden="true" />;
}



const categoryProducts = {
  Novel: [
    { id: 101, product: novel1, title: "Novel One", description: "A story you cannot put down.", price: 399 },
    { id: 102, product: novel2, title: "Novel Two", description: "Gripping tales and great reads.", price: 449 },
    { id: 103, product: novel3, title: "Novel Three", description: "Bestselling fiction for everyone.", price: 349 },
    { id: 104, product: novel4, title: "Novel Four", description: "Escape into another world.", price: 499 },
    { id: 105, product: novel5, title: "Novel Five", description: "A timeless modern classic.", price: 299 },
  ],
  Jewellry: [
    { id: 201, product: jewel1, title: "Jewel One", description: "Elegant shine for every occasion.", price: 1999 },
    { id: 202, product: jewel2, title: "Jewel Two", description: "Handcrafted with fine detail.", price: 2499 },
    { id: 203, product: jewel3, title: "Jewel Three", description: "Classic design, modern finish.", price: 2999 },
    { id: 204, product: jewel4, title: "Jewel Four", description: "Sparkle that lasts.", price: 1799 },
    { id: 205, product: jewel5, title: "Jewel Five", description: "A perfect gift choice.", price: 3499 },
  ],
  Beauty: [
    // Beauty images are not imported yet. Add your own images and import them like the others.
    { id: 301, product: BeautyS1, title: "Lip Balm", description: "Soft, smooth and moisturised lips.", price: 299 },
    { id: 302, product: BeautyS2, title: "Beauty Two", description: "Daily glow essentials.", price: 599 },
    { id: 303, product: BeautyS3, title: "Beauty Three", description: "Gentle care for your skin.", price: 799 },
    { id: 304, product: BeautyS4, title: "Beauty Three", description: "Gentle care for your skin.", price: 799 },
   { id: 305, product: BeautyS5, title: "Beauty Three", description: "Gentle care for your skin.", price: 799 },
 
  ],
  Sports: [
    { id: 401, product: dumbell1, title: "Dumbbell Set", description: "Build strength at home.", price: 1499 },
    { id: 402, product: dumbell2, title: "Sports Two", description: "Made for tough workouts.", price: 1799 },
    { id: 403, product: dumbell3, title: "Sports Three", description: "Durable and comfortable grip.", price: 1299 },
    { id: 404, product: dumbell4, title: "Sports Four", description: "Train harder, every day.", price: 1599 },
    { id: 405, product: dumbell5, title: "Sports Five", description: "Perfect for every fitness level.", price: 1999 },
  ],
  Kids: [
    { id: 501, product: kid1, title: "Kids One", description: "Fun and comfy for little ones.", price: 699 },
    { id: 502, product: kid2, title: "Kids Two", description: "Bright, playful and safe.", price: 799 },
    { id: 503, product: kid3, title: "Kids Three", description: "Made for everyday adventures.", price: 899 },
    { id: 504, product: kid4, title: "Kids Four", description: "Soft fabrics, happy kids.", price: 749 },
    { id: 505, product: kid5, title: "Kids Five", description: "Cute style, great quality.", price: 649 },
  ],
};
const SWIPE_THRESHOLD = 40;
const MAX_DOTS = 3;

function Product() {
  const [activeCategory, setActiveCategory] = useState(null);
  // FIX: pehle ye `product` naam se tha aur neeche map ke andar bhi `const product = product[index]`
  // likha tha (same naam), isse error aata tha. Isliye list ka naam `products` kar diya.
  const products = activeCategory ? categoryProducts[activeCategory] : productData;
  const [hoveredCategory, setHoveredCategory] = useState(null);
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);
  const [current, setCurrent] = useState(Math.min(2, productData.length - 1));
  const [flippedIds, setFlippedIds] = useState([]);
  const [peelKey, setPeelKey] = useState(0);
  const peelTimerRef = useRef(null);
  const mobileTrackRef = useRef(null);
  const isProgrammaticScrollRef = useRef(false);
  const programmaticTimerRef = useRef(null);
  const touchStartRef = useRef({ x: 0, y: 0 });
 const navigate = useNavigate();
  const total = products.length;

   
  useEffect(() => {
    const start = Math.min(2, products.length - 1);
    setCurrent(start);
    setFlippedIds([]);
    const el = mobileTrackRef.current;
    if (el && window.innerWidth <= 768) {
      el.scrollTo({ left: start * el.clientWidth, behavior: "auto" });
    }
    
  }, [activeCategory]);



  
  useEffect(() => {
    return () => {
      if (peelTimerRef.current) clearTimeout(peelTimerRef.current);
      if (programmaticTimerRef.current) clearTimeout(programmaticTimerRef.current);
    };
  }, []);

  
  useEffect(() => {
    const el = mobileTrackRef.current;
    if (el && window.innerWidth <= 768) {
      el.scrollTo({ left: current * el.clientWidth, behavior: "auto" });
    }

  }, []);

  const moveToIndex = (nextIndex, syncMobileScroll = true) => {
    const normalized = ((nextIndex % total) + total) % total;
    setCurrent(normalized);
    setPeelKey((prev) => prev + 1);
    if (peelTimerRef.current) clearTimeout(peelTimerRef.current);
    peelTimerRef.current = setTimeout(() => {
      setPeelKey(0);
    }, 850);

    if (syncMobileScroll && mobileTrackRef.current && window.innerWidth <= 768) {
      const el = mobileTrackRef.current;
      isProgrammaticScrollRef.current = true;
      el.scrollTo({
        left: normalized * el.clientWidth,
        behavior: "smooth",
      });
      if (programmaticTimerRef.current) clearTimeout(programmaticTimerRef.current);
      programmaticTimerRef.current = setTimeout(() => {
        isProgrammaticScrollRef.current = false;
      }, 500);
    }
  };

  const handlePrev = () => moveToIndex(current - 1);
  const handleNext = () => moveToIndex(current + 1);

  
  const handleMobileScroll = () => {
    if (isProgrammaticScrollRef.current || !mobileTrackRef.current) return;
    const el = mobileTrackRef.current;
    const cardWidth = el.clientWidth;
    if (!cardWidth) return;
    const idx = clamp(Math.round(el.scrollLeft / cardWidth), 0, total - 1);
    if (idx !== current) {
      setCurrent(idx);
    }
  };

  
  const handleTouchStart = (e) => {
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e) => {
    const touch = e.changedTouches[0];
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    if (Math.abs(dx) > SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
  };

 
  const dotCount = Math.min(MAX_DOTS, total);
  const dotStart = clamp(current - 1, 0, total - dotCount);
  const visibleDots = Array.from({ length: dotCount }, (_, i) => dotStart + i);

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const shareProduct = async (product) => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({
          title: product.title,
          text: product.description,
          url,
        });
      } else {
        await navigator.clipboard.writeText(url);
      }
    } catch {
      
    }
  };

  const addToCart = (product) => {
    setCart((prev) =>
      prev.some((item) => item.id === product.id) ? prev : [...prev, product]
    );
  };

  const handleCenterFirstHover = (id) => {
    setFlippedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const offsets =
    total >= 5 ? [-2, -1, 0, 1, 2] : total >= 3 ? [-1, 0, 1] : [0];

  return (
    <section className="trending-section">
      
      <div className="trending-header">
        <h2 className="trending-title">
          <span className="fire-img">
            <FaFire />
          </span>
          <span>Trending Products</span>
        </h2>

        <div className="trending-categories-box">
          <div className="trending-categories">
            {categories.map((category) => (
              <button
                key={category.name}
                type="button"
                className={`trending-category ${
                  hoveredCategory === category.name ||
                  (!hoveredCategory && activeCategory === category.name)
                    ? "active"
                    : ""
                }`}
                onMouseEnter={() => setHoveredCategory(category.name)}
                
                onMouseLeave={() => setHoveredCategory(null)}
                onClick={() => setActiveCategory(activeCategory === category.name ? null : category.name)}
             
              >
                <span className="category-icon">{category.icon}</span>
                <span className="category-name">{category.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      
      <div className="featured-stage">
        <ParticleField />

        <button
          type="button"
          className="feat-arrow feat-prev"
          aria-label="Previous product"
          onClick={handlePrev}
        >
          <FaChevronLeft />
        </button>

        
        <div
          className="featured-track desktop-track"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {offsets.map((offset) => {
            const index = (current + offset + total) % total;
            const product = products[index];
            const isCenter = offset === 0;
            const isFlipped = isCenter && flippedIds.includes(product.id);
            const inWishlist = wishlist.includes(product.id);
            const inCart = cart.some((item) => item.id === product.id);

            return (
              <div
                key={`${product.id}-${offset}`}
                className={`feat-card pos-${
                  offset < 0 ? "l" : offset > 0 ? "r" : "c"
                } ${
                  isCenter
                    ? "is-center"
                    : Math.abs(offset) === 1
                    ? "is-near"
                    : "is-far"
                } ${isFlipped ? "is-flipped" : ""}`}
                onMouseEnter={() => {
                  if (isCenter) handleCenterFirstHover(product.id);
                }}
                onClick={() => {
                  if (!isCenter) moveToIndex(index);
                }}
              >
                <div className="feat-actions">
                  <button
                    type="button"
                    className={`feat-action ${inWishlist ? "wish-active" : ""}`}
                    aria-label="Add to wishlist"
                    aria-pressed={inWishlist}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWishlist(product.id);
                    }}
                  >
                    {inWishlist ? <FaHeart /> : <FaRegHeart />}
                  </button>

                  <button
                    type="button"
                    className="feat-action"
                    aria-label="Share product"
                    
                  >
                    <FaShareAlt />
                  </button>
                </div>

                <div className="feat-image-area">
                  <img
                    src={product.product}
                    alt={product.title}
                    className="feat-image"
                    loading="lazy"
                    draggable="false"
                    onClick={()=>navigate("/productdetails")} />

                  {isCenter && peelKey > 0 && (
                    <span
                      key={peelKey}
                      className="gold-foil-peel"
                      aria-hidden="true"
                    />
                  )}
                </div>

                <div className="feat-info">
                  <h3 >{product.title}</h3>
                  <p className="feat-desc">{product.description}</p>

                  <div className="feat-bottom">
                    <span className="feat-price">
                      ₹{product.price.toLocaleString("en-IN")}
                    </span>

                    {isCenter ? (
                      <button
                        type="button"
                        className={`feat-add-btn ${inCart ? "cart-added" : ""}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart(product);
                        }}
                      >
                        <FaShoppingBag />
                        <span>{inCart ? "Added" : "Add to Cart"}</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        className={`feat-cart-icon ${inCart ? "cart-added" : ""}`}
                        aria-label="Add to cart"
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart(product);
                        }}
                      >
                        <FaShoppingBag />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        
        <div
          ref={mobileTrackRef}
          className="featured-track mobile-snap-track"
          onScroll={handleMobileScroll}
        >
          {products.map((product, index) => {
            const isCenter = index === current;
            const isFlipped = isCenter && flippedIds.includes(product.id);
            const inWishlist = wishlist.includes(product.id);
            const inCart = cart.some((item) => item.id === product.id);

            return (
              <div
                key={product.id}
                className={`feat-card is-center mobile-snap-card ${
                  isFlipped ? "is-flipped" : ""
                }`}
                onMouseEnter={() => handleCenterFirstHover(product.id)}
              >
                <div className="feat-actions">
                  <button
                    type="button"
                    className={`feat-action ${inWishlist ? "wish-active" : ""}`}
                    aria-label="Add to wishlist"
                    aria-pressed={inWishlist}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWishlist(product.id);
                    }}
                  >
                    {inWishlist ? <FaHeart /> : <FaRegHeart />}
                  </button>

                  <button
                    type="button"
                    className="feat-action"
                    aria-label="Share product"
                    onClick={(e) => {
                      e.stopPropagation();
                      shareProduct(product);
                    }}
                  >
                    <FaShareAlt />
                  </button>
                </div>

                <div className="feat-image-area">
                  <img
                    src={product.product}
                    alt={product.title}
                    className="feat-image"
                    loading="lazy"
                    draggable="false"
                  />

                  {isCenter && peelKey > 0 && (
                    <span
                      key={peelKey}
                      className="gold-foil-peel"
                      aria-hidden="true"
                    />
                  )}
                </div>

                <div className="feat-info">
                  <h3>{product.title}</h3>
                  <p className="feat-desc">{product.description}</p>

                  <div className="feat-bottom">
                    <span className="feat-price">
                      ₹{product.price.toLocaleString("en-IN")}
                    </span>

                    <button
                      type="button"
                      className={`feat-add-btn ${inCart ? "cart-added" : ""}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(product);
                      }}
                    >
                      <FaShoppingBag />
                      <span>{inCart ? "Added" : "Add to Cart"}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          className="feat-arrow feat-next"
          aria-label="Next product"
          onClick={handleNext}
        >
          <FaChevronRight />
        </button>

        
        <div className="feat-pagination">
          {visibleDots.map((i) => (
            <button
              key={products[i].id}
              type="button"
              aria-label={`Go to product ${i + 1}`}
              className={i === current ? "active" : ""}
              onClick={() => moveToIndex(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Product;