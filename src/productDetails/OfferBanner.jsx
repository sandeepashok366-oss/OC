import React from 'react';
import './OfferBanner.css';
import offerBg from '../assets/FinalBP.png';
import group from "../assets/groupp2.png";
const OfferBanner = ({ backgroundImageUrl = offerBg, onCreateGroup }) => {
  return (
    <section
      className="group-offer-banner"
      aria-label="App exclusive offer"
      onClick={onCreateGroup}
    >
      <img src={backgroundImageUrl} alt="" className="offer-banner-img" />

      <div className="offer-copy">
       
        <h2 className="offer-title" data-text="UNLOCK BIGGER SAVINGS">
          UNLOCK BIGGER SAVINGS
        </h2>
        <div className="offer-pills">
          <span className="offer-pill-light">ON YOUR FIRST ORDER</span>
          <span className="offer-pill-dark">
            <span aria-hidden="true">⭐</span> Group Shop Exclusive Offer
          </span>
        </div>
      </div>

      
      <div className="offer-action">
  <img src={group} alt="" className="offer-group-img" />
  <button type="button" className="offer-cta">
    Shop Now <span aria-hidden="true">→</span>
  </button>
</div>
    </section>
  );
};

export default OfferBanner;