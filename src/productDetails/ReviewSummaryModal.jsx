import React, { useState } from "react";
import { createPortal } from "react-dom";
import "./ReviewSummaryModal.css";

/* */
const SUMMARY = { score: 4.2, total: "1,824", recommend: 96 };
const ROWS = [
  [5, "🥰 Absolute Love!", 78, "#e0a526"],
//   [4, "👍 Very Good", 56, "#fbcf45"],
  [3, "🤔 It’s Okay", 63, "#e3b25c"],
//   [2, "😐 Needs Improvement", 44, "#f79a78"],
  [1, "😣 Not For Me", 38, "#c98a9d"],
];
// const TAGS = [["Story", 4.8], ["Writing", 4.6], ["Value", 4.7], ["Delivery", 4.9], ["Paper", 4.5]];

export function SummaryGauge() {
  return (
    <div className="rsm-gauge">
      <svg viewBox="0 0 200 150" aria-hidden="true">
        <path className="rsm-track" d="M40 140 A80 80 0 1 1 160 140" pathLength="100" />
        <path className="rsm-fill" d="M40 140 A80 80 0 1 1 160 140" pathLength="100"
          strokeDasharray={`${(SUMMARY.score / 5) * 100} 100`} />
      </svg>
      <div className="rsm-score">
        <strong>{SUMMARY.score} ⭐</strong>
        <span>{SUMMARY.total} Verified<br />Reviews</span>
      </div>
      <em className="rsm-pill top">🔥 Top Rated</em>
      <em className="rsm-pill rec">{SUMMARY.recommend}% Recommend</em>
      <em className="rsm-pill buy">Verified Buyers</em>
    </div>
  );
}

export function SummaryRows() {
  return ROWS.map(([star, label, percent, color]) => (
    <div className="rsm-row" key={star}>
      <div className="rsm-stars">
        <b>{star} Star{star > 1 && "s"}</b>
        <span>{"★".repeat(star)}<i>{"★".repeat(5 - star)}</i></span>
      </div>
      <div className={`rsm-meter ${star === 5 ? "best" : ""}`}>
        <div><span>{label}</span><b style={{ color }}>{percent}%</b></div>
        <div className="rsm-bar"><i style={{ width: `${percent}%`, background: color }} /></div>
      </div>
    </div>
  ));
}

export default function ReviewSummaryModal({ reviews, renderReview, onClose, onWrite }) {
  const [showList, setShowList] = useState(false);
  const photos = reviews.filter((r) => r.image);

  return createPortal(
    <div className="rsm-overlay" onClick={onClose}>
      <div className="rsm" role="dialog" aria-modal="true" aria-label="Community reviews" onClick={(e) => e.stopPropagation()}>
        <div className="rsm-head">
          {/* <h3>💬 Community Voice &amp; Reviews</h3>
          <button type="button" onClick={onClose} aria-label="Close">✕</button> */}
        </div>

        <div className="rsm-body">
          <div>
            <h4>The Verdict</h4>
            <SummaryGauge />

            <h4>Customer Photos ({photos.length})</h4>
            <div className="rsm-photos">
              {photos.length
                ? photos.slice(0, 4).map((r) => <img key={r.id} src={r.image} alt={`By ${r.author}`} />)
                : <p>No photos yet</p>}
            </div>
          </div>

          <div>
            <h4>Radial Star &amp; Emotion Spectrum Breakdown</h4>
            <SummaryRows />

            {/* <div className="rsm-tags">
              {TAGS.map(([name, value]) => <span key={name}>{name} <b>{value}</b> ★</span>)}
            </div> */}

            <div className="rsm-actions">
              {/* <button type="button" className="primary" onClick={onWrite}>✍️ Share Your Experience</button>
              <button type="button" onClick={() => setShowList((v) => !v)}>
                {showList ? "Hide Reviews" : `Browse All Reviews (${reviews.length})`}
              </button> */}
            </div>
          </div>

          {showList && <div className="rsm-list">{reviews.map(renderReview)}</div>}
        </div>
      </div>
    </div>,
    document.body
  );
}




