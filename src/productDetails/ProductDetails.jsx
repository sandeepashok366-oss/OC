import React, { useState } from 'react';
import novel1 from '../assets/novels/novel1.avif';
import novel2 from '../assets/novels/novel2.jpg';
import novel3 from '../assets/novels/novel3.webp';
import novel4 from '../assets/novels/novel4.jpg';
import './productDetails.css';
import AddToCartButton from './AddToCartButton';
import BuyNowButton from './BuyNowButton';
import QuantityStepper from './QuantityStepper';
import Header from '../Layout/Header';
import SimillarProduct from './SimillarProduct';
import ImageModal from './ImageModal';
import { FaCaretDown, FaCaretUp } from "react-icons/fa";
import comm1 from "../assets/cummunity.png";


const communityimg=[
  comm1,
  
]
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
  { key: 'smile', label: 'Smile', emoji: '🙂', percent: 78, fillColor: 'rgba(245, 158, 11, 0.22)', ringColor: 'rgba(245, 158, 11, 0.35)' },
  { key: 'happy', label: 'Happy', emoji: '😄', percent: 56, fillColor: 'rgba(250, 204, 21, 0.22)', ringColor: 'rgba(250, 204, 21, 0.35)' },
  { key: 'normal', label: 'Normal', emoji: '😐', percent: 63, fillColor: 'rgba(148, 163, 184, 0.22)', ringColor: 'rgba(148, 163, 184, 0.35)' },
  { key: 'sad', label: 'Sad', emoji: '🙁', percent: 44, fillColor: 'rgba(56, 189, 248, 0.20)', ringColor: 'rgba(56, 189, 248, 0.35)' },
  { key: 'crying', label: 'Crying', emoji: '😢', percent: 38, fillColor: 'rgba(129, 140, 248, 0.22)', ringColor: 'rgba(129, 140, 248, 0.35)' },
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

// Publisher, pages, ISBN apni actual copy se dekh kar bharo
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
  style={{
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    padding: "4px 0",
    border: "none",
    background: "none",
    font: "inherit",
    color: "inherit",
    cursor: "pointer",
    userSelect: "none",
  }}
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
  const [activeImage, setActiveImage] = useState(product.images[0]);
  const [cumActive,setCumActive] = useState(communityimg[0]);
  const [quantity, setQuantity] = useState(1);
  const [lens, setLens] = useState(null);
  const [showFullDesc, setShowFullDesc] = useState(false);
  const [showRatingBreakdown, setShowRatingBreakdown] = useState(false);
  const [showModal,setShowModal] =useState(false);
  const isLongDesc = product.description.length > DESC_LIMIT;
  const visibleDesc =
    showFullDesc || !isLongDesc
      ? product.description
      : product.description.slice(0, DESC_LIMIT).trimEnd();

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    const clamp = (v) => Math.min(Math.max(v - LENS / 2, 0), 100 - LENS);
    setLens({ left: clamp(x), top: clamp(y) });
  };

  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);

  return (
    <>
    <Header/>
    <div className="product-details">



     <section className="product-details-img">
  <div className="main-img">
    {/* lens sirf is div ke andar chalega */}
    <div
      className="main-img-area"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setLens(null)}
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

    {/* button main-img-area ke bahar hai */}
    <button
      type="button"
      className="image-click"
      onClick={() => {
        setLens(null);
        setShowModal(true);
      }}
    >
      Click to see full view
    </button>

    <div className="img-icons">
      <span title="Wishlist">
        <svg viewBox="0 0 24 24">
          <path d="M12 21s-8-5.3-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.7-8 11-8 11z" />
        </svg>
      </span>
      <span title="Share">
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
    images={product.images}
    activeImage={activeImage}
    onSelect={setActiveImage}
    title={product.title}
    onClose={() => setShowModal(false)}
  />
)}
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
        <div className="rating-pop" role="dialog" aria-label="Rating breakdown">
          <button
            type="button"
            className="rating-close"
            onClick={() => setShowRatingBreakdown(false)}
            aria-label="Close"
          >
            ✕
          </button>

          <p className="rating-pop-title">
            <span>★★★★☆</span> 4.2 out of 5
          </p>

          {RATING_BREAKDOWN.map((item, index) => (
            <div className="rating-row" key={item.key}>
              <span className="rating-star">{5 - index} star</span>

              <div
                className="rating-bar"
                style={{
                  '--fill': `${item.percent}%`,
                  '--bar-color': item.ringColor,
                }}
              >
                <span>{item.percent}%</span>
              </div>

              <span className="rating-emoji" role="img" aria-label={item.label}>
                {item.emoji}
              </span>
            </div>
          ))}
        </div>
      </div>
    )}
  </span>
</div>

        <p className="price">
          <span className="discount">-{discount}%</span> ₹{product.price}
        </p>
        <p className="mrp">
          M.R.P.: <del>₹{product.mrp}</del>
        </p>

        <hr />
        <Accordion title="Top highlights" defaultOpen>
          <InfoTable rows={highlights} />
        </Accordion>

        <hr />

        <Accordion title="Description" defaultOpen>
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

        <Accordion title="Features & Specs" defaultOpen>
          <InfoTable rows={features} />
        </Accordion>

        <hr />

        <Accordion title="Item details" defaultOpen>
          <InfoTable rows={itemDetails} />
        </Accordion>
      </section>

      <section className="product-details-trends">
        <div className="side-community">
  <img src={cumActive} alt="MAXZO Community" />
  <div className="side-community-text">
    <h3>Join the MAXZO Community</h3>
    <p>Reviews and ideas from shoppers like you</p>
    <button type="button">Join Community →</button>
  </div>
</div>

      <div className="buy-card">
  <div className="price-row">
    <p className="price">₹{product.price * quantity}</p>
    <AddToCartButton image={activeImage} quantity={quantity} />
  </div>

  <div className="stock-row">
    <BuyNowButton />
  </div>

  <div className="qty-row">
    <span>Quantity</span>
    <QuantityStepper value={quantity} onChange={setQuantity} />
  </div>
</div>
        <div>

          </div>
           <div className="rating-pop-wr">
        <div className="rating-pop-w" role="dialog" aria-label="Rating breakdown">
          

          <p className="rating-pop-title">
            <span>★★★★☆</span> 4.2 out of 5
          </p>

          {RATING_BREAKDOWN.map((item, index) => (
            <div className="rating-row" key={item.key}>
              <span className="rating-star">{5 - index} star</span>

              <div
                className="rating-bar"
                style={{
                  '--fill': `${item.percent}%`,
                  '--bar-color': item.ringColor,
                }}
              >
                <span>{item.percent}%</span>
              </div>

              <span className="rating-emoji" role="img" aria-label={item.label}>
                {item.emoji}
              </span>
            </div>
          ))}
        </div>
      </div>
      </section>
    </div>
    <SimillarProduct/>
    </>
  );
}

export default ProductDetails;