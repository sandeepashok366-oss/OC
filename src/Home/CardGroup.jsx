import React, { useCallback, useEffect, useState } from "react";
import "./CardGroup.css";

import groupImg from "../assets/groupUnique1.png";
import comm1 from "../assets/comm1.png";
import comm2 from "../assets/comm2.png";
import group1 from "../assets/grouppp1.png";
import group2 from "../assets/groupp2.png";
import group3 from "../assets/groupUnique2.png";

/* ---------- SLIDER IMAGES ---------- */


const GROUP_IMAGES = [groupImg, group1, group2, group3];


const COMMUNITY_SLIDES = [{ img: comm1 }, { img: comm2 }];


const SLIDE_TIME = 3500;


const PRODUCTS = [
  { id: "sofa", name: "3 Seater Sofa", price: "₹18,999", x: 74, y: 37 },
  { id: "lamp", name: "Floor Lamp", price: "₹2,499", x: 89.5, y: 27 },
  { id: "bed", name: "Bedsheet Set", price: "₹1,299", x: 74, y: 80 },
];


const SOFA_SHAPE =
  "polygon(67% 36%, 69% 32%, 72% 33%, 73% 29%, 82% 31%, 83% 36%, 85% 37%, 84% 45%, 68% 43%)";


const SOFA_COLORS = [
  { id: "original", label: "Original", color: "#d9d4cc", tint: null, img: null },
  { id: "blue", label: "Blue", color: "#4a6fb5", tint: "#7f9fe0", img: null },
  { id: "green", label: "Green", color: "#5d8a66", tint: "#94bf9b", img: null },
];


const OBJECTS = [
  { id: "shoe", right: 0.912, y: 0.554, w: 0.2, h: 0.17, anim: "float" },
  { id: "headphones", right: 0.788, y: 0.512, w: 0.14, h: 0.16, anim: "float-late" },
  { id: "bag", right: 0.118, y: 0.752, w: 0.16, h: 0.29, anim: "swing" },
];


const BUBBLES = [
  { x: 4, s: 18, d: 11, delay: -3, sway: 12 },
  { x: 11, s: 30, d: 14, delay: -9, sway: -16 },
  { x: 19, s: 12, d: 9, delay: -6, sway: 10 },
  { x: 28, s: 24, d: 12, delay: -1, sway: -12 },
  { x: 37, s: 14, d: 10, delay: -7, sway: 14 },
  { x: 46, s: 34, d: 15, delay: -11, sway: -18 },
  { x: 55, s: 16, d: 9.5, delay: -4, sway: 10 },
  { x: 63, s: 26, d: 13, delay: -8, sway: -14 },
  { x: 72, s: 12, d: 10.5, delay: -2, sway: 12 },
  { x: 80, s: 22, d: 12.5, delay: -10, sway: -10 },
  { x: 88, s: 32, d: 14.5, delay: -5, sway: 16 },
  { x: 95, s: 16, d: 9, delay: -7.5, sway: -12 },
];

/* ---------- SLIDER LOGIC ---------- */

function useSlider(length, paused) {
  const [slide, setSlide] = useState({ index: 0, prev: null });

  const go = useCallback(
    (i) => setSlide((s) => (i === s.index ? s : { index: i, prev: s.index })),
    []
  );

  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(() => go((slide.index + 1) % length), SLIDE_TIME);
    return () => clearTimeout(timer);
  }, [slide.index, paused, length, go]);

  const slideClass = (i) =>
    `hero-slide ${i === slide.index ? "is-active" : ""} ${
      i === slide.prev ? "is-prev" : ""
    }`;

  return { slideClass };
}

// Mouse card 
function useHover() {
  const [hover, setHover] = useState(false);
  const handlers = {
    onPointerEnter: (e) => e.pointerType === "mouse" && setHover(true),
    onPointerLeave: () => setHover(false),
  };
  return [hover, handlers];
}

/* ---------- LETTER-BY-LETTER 3D FLIP TEXT ---------- */


function FlipText({ as: Tag = "span", text, className = "", offset = 0 }) {
  const words = text.split(" ");
  let count = offset;

  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, w) => (
        <React.Fragment key={w}>
          <span className="hero-word" aria-hidden="true">
            {word.split("").map((ch, l) => (
              <span
                key={l}
                className="hero-letter"
                style={{ "--i": count++ }}
              >
                {ch}
              </span>
            ))}
          </span>
          {w < words.length - 1 && " "}
        </React.Fragment>
      ))}
    </Tag>
  );
}

// Title 
const letterCount = (text) => text.replace(/ /g, "").length;

/* ---------- ICONS ---------- */

function GroupIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="8" r="3.2" />
      <path d="M6.5 19c0-3.2 2.4-5.2 5.5-5.2s5.5 2 5.5 5.2z" />
      <circle cx="4.8" cy="10" r="2.1" />
      <path d="M1.5 17.5c0-2.2 1.3-3.6 3.6-3.7" />
      <circle cx="19.2" cy="10" r="2.1" />
      <path d="M22.5 17.5c0-2.2-1.3-3.6-3.6-3.7" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 12h16M13 5l7 7-7 7" />
    </svg>
  );
}

// Image
function Stage({ img, alt, objects = [], children }) {
  const [ratio, setRatio] = useState(2.17);

  return (
    <div className="hero-stage" style={{ "--r": ratio }}>
      <img
        src={img}
        alt={alt}
        className="hero-img"
        onLoad={(e) =>
          setRatio(e.target.naturalWidth / e.target.naturalHeight)
        }
      />
      <div className="hero-fade"></div>

      
      {objects.map((o) => {
        const x = 100 - (o.right / ratio) * 100;
        const y = o.y * 100;
        const mask = `radial-gradient(ellipse ${(o.w / ratio) * 50}% ${
          o.h * 50
        }% at ${x}% ${y}%, #000 70%, transparent 100%)`;

        return (
          <div
            key={o.id}
            aria-hidden="true"
            className={`hero-object is-${o.anim}`}
            style={{
              backgroundImage: `url("${img}")`,
              maskImage: mask,
              WebkitMaskImage: mask,
              transformOrigin: `${x}% ${
                o.anim === "swing" ? y - o.h * 50 : y
              }%`,
            }}
          ></div>
        );
      })}
      {children}
    </div>
  );
}

/* ---------- GROUP CARD (left) ---------- */

const GROUP_TITLE = "Shop together and save more with your group";
const GROUP_DESC = "Get better prices and exclusive benefits";

function GroupCard() {
  const [copied, setCopied] = useState(false);
  const [hover, hoverHandlers] = useHover();
  const { slideClass } = useSlider(GROUP_IMAGES.length, hover);

  

  return (
    <div className="hero-card hero-group" {...hoverHandlers}>
      {GROUP_IMAGES.map((img, i) => (
        <div key={i} className={slideClass(i)}>
          
          <img src={img} alt="" className="hero-backdrop" />
          <div className="hero-media">
            <Stage
              img={img}
              alt="Friends shopping together"
              objects={i === 0 ? OBJECTS : []}
            />
          </div>
        </div>
      ))}

      <div className="hero-content">
        
        <FlipText as="h3" className="hero-title" text={GROUP_TITLE} />
        <FlipText
          as="p"
          className="hero-desc"
          text={GROUP_DESC}
          offset={letterCount(GROUP_TITLE)}
        />

        {/* heartbeat */}
        <div className="hero-btn-wrap">
          <span className="hero-btn-icon" aria-hidden="true">
            <GroupIcon />
          </span>
          <button type="button" className="hero-btn is-beat">
            {copied ? "Link copied ✓" : "Start a Group"}
            <ArrowIcon />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------- COMMUNITY CARD (right) ---------- */

const COMMUNITY_TITLE = "Get real ideas from the MAXZO Community";
const COMMUNITY_DESC = "Reviews and inspiration from shoppers like you";

function CommunityCard({ onAddToCart }) {
  const [openId, setOpenId] = useState(null);
  const [sofa, setSofa] = useState(SOFA_COLORS[0]);
  const [added, setAdded] = useState([]);
  const [hover, hoverHandlers] = useHover();

  
  const { slideClass } = useSlider(
    COMMUNITY_SLIDES.length,
    hover || openId !== null
  );

  const product = PRODUCTS.find((p) => p.id === openId);

  const addToCart = () => {
    onAddToCart?.(
      openId === "sofa" ? { ...product, color: sofa.label } : product
    );
    setAdded((list) => [...list, openId]);
  };

  return (
    <div className="hero-card hero-community" {...hoverHandlers}>
      {COMMUNITY_SLIDES.map((slide, i) => {
        const spots = slide.hotspots;
        const image = spots ? sofa.img || slide.img : slide.img;

        return (
          <div key={i} className={slideClass(i)}>
            <div className="hero-media">
              <Stage img={image} alt="MAXZO community rooms">
                {spots && sofa.tint && !sofa.img && (
                  <div
                    className="hero-tint"
                    style={{ background: sofa.tint, clipPath: SOFA_SHAPE }}
                  ></div>
                )}

                {spots &&
                  PRODUCTS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      className="hero-hotspot"
                      style={{ left: `${p.x}%`, top: `${p.y}%` }}
                      aria-label={`${p.name} dekhein`}
                      aria-expanded={openId === p.id}
                      onClick={() => setOpenId(openId === p.id ? null : p.id)}
                    ></button>
                  ))}

                {spots && product && (
                  <div
                    className={`hero-popup ${product.y > 50 ? "is-above" : ""}`}
                    style={{ left: `${product.x}%`, top: `${product.y}%` }}
                  >
                    <button
                      type="button"
                      className="hero-close"
                      aria-label="Band karein"
                      onClick={() => setOpenId(null)}
                    >
                      ×
                    </button>
                    <strong>{product.name}</strong>
                    <span>{product.price}</span>

                    {product.id === "sofa" && (
                      <div className="hero-swatches">
                        {SOFA_COLORS.map((c) => (
                          <button
                            key={c.id}
                            type="button"
                            className={sofa.id === c.id ? "is-active" : ""}
                            style={{ background: c.color }}
                            aria-label={c.label}
                            onClick={() => setSofa(c)}
                          ></button>
                        ))}
                      </div>
                    )}

                    <button type="button" className="hero-add" onClick={addToCart}>
                      {added.includes(product.id) ? "Added ✓" : "Add to Cart"}
                    </button>
                  </div>
                )}
              </Stage>
            </div>
          </div>
        );
      })}

      {/* Halke bubbles upar se neeche girte hain */}
      <div className="hero-bubbles" aria-hidden="true">
        {BUBBLES.map((b, i) => (
          <span
            key={i}
            className="hero-bubble"
            style={{
              "--x": `${b.x}%`,
              "--s": `${b.s}px`,
              "--d": `${b.d}s`,
              "--delay": `${b.delay}s`,
              "--sway": `${b.sway}px`,
            }}
          ></span>
        ))}
      </div>

      <div className="hero-content">
        {/* Card par hover ho tabhi har letter ek ke baad ek 3D flip hota hai */}
        <FlipText as="h3" className="hero-title" text={COMMUNITY_TITLE} />
        <FlipText
          as="p"
          className="hero-desc"
          text={COMMUNITY_DESC}
          offset={letterCount(COMMUNITY_TITLE)}
        />

        {/* Border par halka ring bada-chhota hota rehta hai (pulsating) */}
        <button type="button" className="hero-btn is-pulse">
          Join Community
          <ArrowIcon />
        </button>
      </div>
    </div>
  );
}

function CardGroup({ onAddToCart }) {
  return (
    <div className="hero-wrapper">
      <div className="hero-grid">
        <GroupCard />
        <CommunityCard onAddToCart={onAddToCart} />
      </div>
    </div>
  );
}

export default CardGroup;