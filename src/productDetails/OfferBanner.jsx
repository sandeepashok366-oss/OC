import React from 'react';
import './OfferBanner.css';
import offerBg from '../assets/Offer3.png';

const OfferBanner = ({
  backgroundImageUrl = offerBg,
  onCreateGroup,
}) => {
  return (
    <section
      className="group-offer-banner"
      aria-label="Exclusive Group Offer"
      onClick={onCreateGroup}
      role={onCreateGroup ? 'button' : undefined}
      tabIndex={onCreateGroup ? 0 : undefined}
    >
      <img
        src={backgroundImageUrl}
        alt="Exclusive Group Offer"
        className="offer-banner-img"
      />
    </section>
  );
};

export default OfferBanner;