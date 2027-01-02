import React, { useState, useEffect } from 'react';
import novel1 from '../assets/novels/novel1.avif';
import novel2 from '../assets/novels/novel2.jpg';
import novel3 from '../assets/novels/novel3.webp';
import novel4 from '../assets/novels/novel4.jpg';
import './productDetails.css';

import Header from '../Layout/Header';
import SimillarProduct from './SimillarProduct';
import ImageModal from './ImageModal';
import { FaCaretDown, FaCaretUp } from "react-icons/fa";
import comm1 from "../assets/comm1.png";

import ProductAPlusSection from './ProductAPlusSection';
import ProductDetailandReview from './ProductDetailandReview';
import Footer from '../Layout/Footer';
import BuyCard from './BuyCard';
import SecondSectionProductDetails from './SecondSectionProductDetails';
import ProductVariantSelector from '../Custom/ProductVarientSelector';
import HeartButton from '../Custom/HeartButton';
import OfferBanner from "./OfferBanner";
import {CustomerReviewsSidebar} from "./ProductDetailandReview";
/* Scroll to top button */
const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      className={`scroll-top-btn ${visible ? "show" : ""}`}
      aria-label="Scroll to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 19V5" />
        <path d="M5 12l7-7 7 7" />
      </svg>
    </button>
  );
};

const createRipple = (e) => {
  const button = e.currentTarget;
  const rect = button.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height) * 2;

  // keyboard (Enter/Space) se click ho to ripple center se shuru hoga
  const x = e.clientX ? e.clientX - rect.left : rect.width / 2;
  const y = e.clientY ? e.clientY - rect.top : rect.height / 2;

  const ripple = document.createElement("span");
  ripple.className = "ripple";
  ripple.style.width = ripple.style.height = `${size}px`;
  ripple.style.left = `${x - size / 2}px`;
  ripple.style.top = `${y - size / 2}px`;

  button.appendChild(ripple);
  setTimeout(() => ripple.remove(), 600);
};
const communityimg = [comm1];

const product = {
  images: [novel1, novel2, novel3, novel4],
  title: 'Julia Phillips Disappearing Earth Literary Fiction Paperback Novel',
  description:
    'Set on the remote Kamchatka peninsula in northeastern Russia, Disappearing Earth by Julia Phillips is a gripping literary fiction novel. When two young sisters go missing, the event ripples through the tight-knit community over the course of a year. This paperback edition features crisp, easy-to-read typography and durable binding, making it comfortable for long reading sessions at home or while traveling.',
  price: 299,
  mrp: 499,
  points: [
    'GRIPPING STORY: Two young sisters, Alyona and Sophia, go missing on a summer afternoon in Kamchatka, and their disappearance affects an entire community',
    'MANY VOICES: Each chapter follows a different woman whose life is connected to the case, giving the reader many points of view',
    'VIVID SETTING: Volcanoes, tundra, coastline and city life make the remote peninsula feel like a character of its own',
    'DEEP THEMES: The novel explores grief, motherhood, friendship, prejudice and the fears women live with every day',
    'ACCLAIMED DEBUT: Julia Phillips’s first novel was a finalist for the National Book Award for Fiction',
    'PAPERBACK EDITION: Lightweight and easy to carry, suitable for daily reading, travel and gifting',
    'REPLACEMENT: Eligible for 7 days replacement in case of a damaged or defective copy',
  ],
};

const ZOOM = 4;
const LENS = 100 / ZOOM;

const RATING_BREAKDOWN = [
  { stars: 5, emoji: '🥰', label: 'Absolute Love!', percent: 78, bar: 92, color: '#f7c04a,#c98a1c', text: '#b7791f' },
  { stars: 4, emoji: '👍', label: 'Very Good', percent: 56, bar: 56, color: '#ffdc6b,#f5c02c', text: '#b7851f' },
  { stars: 3, emoji: '🤔', label: 'It’s Okay', percent: 63, bar: 63, color: '#efc57a,#d39b48', text: '#a8762c' },
  { stars: 2, emoji: '😐', label: 'Needs Improvement', percent: 44, bar: 44, color: '#ffc0a0,#f89468', text: '#b9602f' },
  { stars: 1, emoji: '😖', label: 'Not For Me', percent: 38, bar: 38, color: '#ffd6d6,#f28b8b', text: '#9c5b6d' },
];



const DESC_LIMIT = 90;

const highlights = [
  ['Author', 'Julia Phillips'],
  ['Genre', 'Literary Fiction, Mystery, Suspense'],
  ['Language', 'English'],
  ['Format', 'Paperback'],
  ['Setting', 'Kamchatka Peninsula, Russia'],
  ['Recognition', 'National Book Award Finalist (2019)'],
  ['Reading Age', 'Adults and mature readers'],
];

const features = [
  ['Story Style', 'Interconnected chapters told through different women'],
  ['Timeline', 'One year, with each chapter covering a month'],
  ['Main Themes', 'Loss, family, community, identity and the safety of women'],
  ['Mood', 'Atmospheric, emotional and suspenseful'],
  ['Binding', 'Paperback'],
  ['Best For', 'Book clubs, travel reading, gifting and fiction lovers'],
];

const itemDetails = [
  ['Book Title', 'Disappearing Earth'],
  ['Author', 'Julia Phillips'],
  ['Publisher', 'Add publisher name'],
  ['Number of Pages', 'Add page count'],
  ['ISBN-13', 'Add ISBN'],
  ['Item Weight', 'Add weight'],
  ['Dimensions', 'Add size'],
  ['Country of Origin', 'Add country'],
  ['Item Type', 'Novel'],
];

function InfoTable({ rows }) {
  return (
    <table className="pd-table">
      <tbody>
        {rows.map(([label, value]) => (
          <tr key={label}>
            <th scope="row">{label}</th>
            <td>{value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Accordion({ title, defaultOpen = false, children }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="pd-acc">
      <h2 className="pd-acc-title">
        <button
          type="button"
          className="pd-acc-btn"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
        >
          <span>{title}</span>
          {open ? <FaCaretUp size={20} /> : <FaCaretDown size={20} />}
        </button>
      </h2>

      {open && <div className="pd-acc-body">{children}</div>}
    </div>
  );
}

function ProductDetails() {
  const [activeImage, setActiveImage] = useState(product.images[1]);
  const [lens, setLens] = useState(null);
  const [showFullDesc, setShowFullDesc] = useState(false);
  const [showRatingBreakdown, setShowRatingBreakdown] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [, setSelectVarient] = useState("");
 const [showReviews, setShowReviews] = useState(false);
  const isLongDesc = product.description.length > DESC_LIMIT;
  const visibleDesc =
    showFullDesc || !isLongDesc
      ? product.description
      : product.description.slice(0, DESC_LIMIT).trimEnd();

  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    const clamp = (v) => Math.min(Math.max(v - LENS / 2, 0), 100 - LENS);
    setLens({ left: clamp(x), top: clamp(y) });
  };

  const openModal = () => {
    setLens(null);
    setShowModal(true);
  };

  return (
    <>
      <Header />
      <OfferBanner/>

      <div className="product-details">
        {/* ================= FIRST SECTION ================= */}
        <section className="product-details-img">
          <div className="main-img">
            {/* Fixed size box */}
            <div
              className="main-img-area"
              onMouseMove={handleMouseMove}
              onMouseLeave={() => setLens(null)}
              onDoubleClick={openModal}
            >
              <img src={activeImage} alt={product.title} />

              {lens && (
                <div
                  className="zoom-lens"
                  style={{
                    left: `${lens.left}%`,
                    top: `${lens.top}%`,
                    width: `${LENS}%`,
                    height: `${LENS}%`,
                  }}
                />
              )}
            </div>

            <button type="button" className="image-click" onClick={openModal}>
              Click to see full view
            </button>

            <div className="img-icons">
              <HeartButton />
              <span title="Share" ClassName = "share-icon">
                <svg viewBox="0 0 24 24">
                  <path d="M12 3v12M8 7l4-4 4 4M6 11H5v10h14V11h-1" />
                </svg>
              </span>
            </div>

            {lens && (
              <div className="zoom-box">
                <div
                  className="zoom-content"
                  style={{
                    width: `${ZOOM * 100}%`,
                    height: `${ZOOM * 100}%`,
                    left: `${-lens.left * ZOOM}%`,
                    top: `${-lens.top * ZOOM}%`,
                  }}
                >
                  <img src={activeImage} alt="" />
                </div>
              </div>
            )}
          </div>

          <div className="thumbnails-img">
            {product.images.map((image, index) => (
              <button
                type="button"
                key={image}
                className={`thumbnails ${activeImage === image ? "active" : ""}`}
                onClick={() => setActiveImage(image)}
              >
                <img src={image} alt={`${product.title} photo ${index + 1}`} />
              </button>
            ))}
          </div>
        </section>

        {showModal && (
          <ImageModal
            images={product.images.includes(activeImage) ? product.images : [activeImage, ...product.images]}
            activeImage={activeImage}
            onSelect={setActiveImage}
            title={product.title}
            onClose={() => setShowModal(false)}
          />
        )}

        {/* ================= SECOND SECTION ================= */}
        <section className="product-details-title">
          
          <h1>{product.title}</h1>

          <div className="rating">
            4.2 ★★★★☆{' '}
            <span
              className="rating-hover"
              onMouseEnter={() => setShowRatingBreakdown(true)}
              onMouseLeave={() => setShowRatingBreakdown(false)}
            >
              <button
                type="button"
                className="rating-view-btn"
                onClick={() => setShowRatingBreakdown(true)}
              >
                (view)
              </button>

             {showRatingBreakdown && (
  <div className="rating-pop-wrap">
    <div className="rating-pop rating-pop--verdict" role="dialog" aria-label="Rating breakdown">
      <button
        type="button"
        className="rating-close"
        onClick={() => setShowRatingBreakdown(false)}
        aria-label="Close"
      >
        ✕
      </button>

      <div className="rv-top">
        <div className="rv-gauge">
          <svg viewBox="28 8 204 172" aria-hidden="true">
            <defs>
              <linearGradient id="rvArcPop" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#ee8a35" />
                <stop offset="0.5" stopColor="#f3b640" />
                <stop offset="1" stopColor="#f7c95c" />
              </linearGradient>
            </defs>
            <path className="rv-arc-track" d="M56.3 161.6 A90 90 0 1 1 203.7 161.6" />
            <path className="rv-arc-fill"pathLength="100" d="M56.3 161.6 A90 90 0 1 1 203.7 161.6" />
          </svg>
          <strong className="rv-score">4.7<span>⭐</span></strong>
        </div>

        <div className="rv-summary">
          <h3>The Verdict</h3>
          <p>0007 Verified Reviews</p>
          <div className="rv-badges">
            <span className="rv-badge rv-badge--top">🔥 Top Rated</span>
            <span className="rv-badge rv-badge--rec">96% Recommend</span>
            <span className="rv-badge rv-badge--rec">Verified Buyers</span>
          </div>
        </div>
      </div>

      <div className="rv-rows">
        {RATING_BREAKDOWN.map((row) => (
          <div className="rv-row" key={row.stars}>
            <div className="rv-row-label">
              <span className="rv-stars" aria-hidden="true">
                {'★'.repeat(row.stars)}
                <i>{'★'.repeat(5 - row.stars)}</i>
              </span>
            </div>

            <div className="rv-meter">
              <div className="rv-meter-head">
                <span>{row.emoji} {row.label}</span>
                <span style={{ color: row.text }}>{row.percent}%</span>
              </div>
              <div className="rv-meter-line">
                <div className="rv-track">
                  <div
                    className="rv-fill"
                    style={{
                      width: `${row.bar}%`,
                      background: `linear-gradient(90deg, ${row.color})`,
                    }}
                  />
                  {row.quote && <span className="rv-quote">{row.quote}</span>}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      
    </div>
  </div>
)}
            </span>
          </div>

          <hr />

          <p className="price">
            <span className="discount">-{discount}%</span> ₹{product.price}
          </p>
          <p className="mrp">
            M.R.P.: <del>₹{product.mrp}</del>
          </p>

          <SecondSectionProductDetails onImageChange={setActiveImage} />

          <ProductVariantSelector category="shoes" onVariantChange={setSelectVarient} />

          <Accordion title="Top highlights" >
            <InfoTable rows={highlights} />
          </Accordion>

          <hr />
          <Accordion title="Description">
            <p className="desc-text">
              {visibleDesc}
              {!showFullDesc && isLongDesc && '... '}
              {isLongDesc && (
                <button
                  type="button"
                  className="more-btn"
                  onClick={() => setShowFullDesc((prev) => !prev)}
                >
                  {showFullDesc ? 'less' : 'more'}
                </button>
              )}
            </p>
          </Accordion>

          <hr />
          <Accordion title="About this item">
            <ul>
              {product.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </Accordion>

          <hr />
          <Accordion title="Features & Specs">
            <InfoTable rows={features} />
          </Accordion>

          <hr />
          <Accordion title="Item details">
            <InfoTable rows={itemDetails} />
          </Accordion>

          <hr />

<div className="tr-card">
  <div className="tr-inner">
    <div className="tr-book">
      <img src={product.images[1]} alt="Reviewed book" />
    </div>

    <div className="tr-info">
      <div className="tr-title">
        {product.title} <i aria-hidden="true">✨</i>
      </div>

      <div className="tr-star-row">
        <div className="tr-stars" role="img" aria-label="4.2 out of 5 stars">
          <span>★★★★★</span>
          <span className="tr-stars-fill">★★★★★</span>
        </div>
        <button
  type="button"
  className="tr-view"
  onClick={() => setShowReviews(true)}
>
  view
</button>
      </div>
    </div>

    <span className="tr-emoji" aria-hidden="true">😊</span>
  </div>
</div>
        </section>

        {/* ================= THIRD SECTION ================= */}
        <section className="product-details-trends">
          <div className="side-community">
            <img src={communityimg[0]} alt="MAXZO Community" />
            <div className="side-community-text">
              <h3>Join the MAXZO Community</h3>
              <p>Reviews and ideas from shoppers like you</p>
             <button type="button" className="join-btn" onClick={createRipple}>
  Join Community →
</button>
            </div>
          </div>

          <div>
           <BuyCard
  product={product}
  price={product.price}
  mrp={product.oldPrice}
  discount={product.discount}
  image={product.image}
  onBuyNow={(qty) => {
    console.log("Buy Now Quantity:", qty);
  }}
/>
          </div>
        </section>
      </div>

      <SimillarProduct />
    
  <ProductAPlusSection />

 {/* <div id="aplus-section">
<CustomerReviewsSidebar/>
</div> */}

<div style={{ display: "none" }}>
  <CustomerReviewsSidebar
    openAll={showReviews}
    onCloseAll={() => setShowReviews(false)}
  />
</div>

      {/* <ProductDetailandReview /> */}
      <ScrollToTop />
      <Footer />
    </>
  );
}

export default ProductDetails;