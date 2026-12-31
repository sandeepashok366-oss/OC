import React from 'react';
import EnchancedBrands from '../assets/EnhancedBrands/EnchancedBrands.png';
import EnhancedBrand1 from '../assets/EnhancedBrands/EnhancedBrand1.png';
import Enhanced2 from '../assets/EnhancedBrands/Enhanced2.png';
import './ProductAPlusSection.css';
import {
  BooksAndAuthorsPanel,
  CustomerReviewsSidebar,
} from './ProductDetailandReview';

const ENHANCED_BANNERS = [
  { src: EnchancedBrands, alt: 'Enhanced brand banner 1' },
  { src: EnhancedBrand1, alt: 'Enhanced brand banner 2' },
  { src: Enhanced2, alt: 'Enhanced brands third image' },
];

const VIDEO_SRC = '';

function ProductAPlusSection() {
  return (
    <section className="aplus-wrapper">
      <div className="aplus-grid">
        {/* LEFT: A+ Banners + Books & Authors */}
        <div className="aplus-banners-col">
          {ENHANCED_BANNERS.map((banner) => (
            <div key={banner.alt} className="aplus-banner-card">
              <img src={banner.src} alt={banner.alt} />
            </div>
          ))}

          <div className="aplus-books-wrap">
            <BooksAndAuthorsPanel />
          </div>
        </div>

        {/* RIGHT: Sticky Full-Height Column  */}
        <div className="aplus-sidebar-col">
          <div className="aplus-sticky-stack">
            <div className="aplus-side-slot aplus-side-slot--video">
              <video
                className="aplus-video-player"
                src={VIDEO_SRC || undefined}
                controls
                playsInline
                muted
                loop
              />
            </div>

            <div className="aplus-side-slot aplus-side-slot--reviews">
              <CustomerReviewsSidebar className="pdr-reviews-col--in-aplus" />
              
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductAPlusSection;