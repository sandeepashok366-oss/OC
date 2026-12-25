import React, { useState } from 'react';
import EnchancedBrands from '../assets/EnhancedBrands/EnchancedBrands.png';
import EnhancedBrand1 from '../assets/EnhancedBrands/EnhancedBrand1.png';
import Enhanced2 from '../assets/EnhancedBrands/Enhanced2.png';
import './ProductAPlusSection.css';

const ENHANCED_BANNERS = [
  { src: EnchancedBrands, alt: 'Enhanced brand banner 1' },
  { src: EnhancedBrand1, alt: 'Enhanced brand banner 2' },
  { src: Enhanced2, alt: 'Enhanced brands third image' },
];

const RATING_BREAKDOWN = [
  { key: 'smile', label: 'Smile', emoji: '🙂', percent: 78, ringColor: 'rgba(245, 158, 11, 0.35)' },
  { key: 'happy', label: 'Happy', emoji: '😄', percent: 56, ringColor: 'rgba(250, 204, 21, 0.35)' },
  { key: 'normal', label: 'Normal', emoji: '😐', percent: 63, ringColor: 'rgba(148, 163, 184, 0.35)' },
  { key: 'sad', label: 'Sad', emoji: '🙁', percent: 44, ringColor: 'rgba(56, 189, 248, 0.35)' },
  { key: 'crying', label: 'Crying', emoji: '😢', percent: 38, ringColor: 'rgba(129, 140, 248, 0.35)' },
];

const VIDEO_SRC = ''; // apna video URL ya import yahan dalein

function ProductAPlusSection() {
  const [showRatingPanel, setShowRatingPanel] = useState(true);

  return (
    <section className="aplus-wrapper">
      <div className="aplus-grid">
        {/* Left: 66.66% Enhanced Brand Content */}
        <div className="aplus-banners-col">
          {ENHANCED_BANNERS.map((banner, index) => (
            <div key={index} className="aplus-banner-card">
              <img src={banner.src} alt={banner.alt} />
            </div>
          ))}
        </div>

        {/* Right: 33.33% Sticky — 1st ke bagal Video, 2nd ke bagal Rating; 3rd aate hi saath upar scroll */}
        <div className="aplus-sidebar-col">
          <div className="aplus-sticky-stack">
            <div className="aplus-side-slot aplus-side-slot--video">
              <video
                className="aplus-video-player"
                src={VIDEO_SRC}
                controls
                playsInline
                muted
                loop
              />
            </div>

            <div className="aplus-side-slot aplus-side-slot--rating">
              {showRatingPanel ? (
                <div className="aplus-rating-card" role="dialog" aria-label="Rating breakdown">
                  <button
                    type="button"
                    className="aplus-rating-close"
                    onClick={() => setShowRatingPanel(false)}
                    aria-label="Close"
                  >
                    ✕
                  </button>

                  <p className="aplus-rating-title">
                    <span>★★★★☆</span> 4.2 out of 5
                  </p>

                  {RATING_BREAKDOWN.map((item, index) => (
                    <div className="aplus-rating-row" key={item.key}>
                      <span className="aplus-rating-star">{5 - index} star</span>

                      <div
                        className="aplus-rating-bar"
                        style={{
                          '--fill': `${item.percent}%`,
                          '--bar-color': item.ringColor,
                        }}
                      >
                        <span>{item.percent}%</span>
                      </div>

                      <span className="aplus-rating-emoji" role="img" aria-label={item.label}>
                        {item.emoji}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <button
                  type="button"
                  className="aplus-rating-reopen"
                  onClick={() => setShowRatingPanel(true)}
                >
                  Show 4.2★ Rating Breakdown
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductAPlusSection;