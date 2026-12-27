import React, { useEffect, useRef, useState } from 'react';
import './HeroSection.css';

// Images
import winter from '../assets/Winter.png';
import Tech from '../assets/Tech.png';
import Feast from '../assets/Feast.png';
import SkinCare from '../assets/SkinCare.png';
import { useNavigate } from 'react-router-dom';

function HeroSection() {
  const wrapperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
const navigate = useNavigate();
  const cardsData = [
    {
      id: 2,
      image: winter,
      bg: '#EEF5ED',
      tag: 'Winter Specials',
      title: 'Gifts Under $25',
      desc: 'Cozy up with the best winter deals for your loved ones. Handpicked warm essentials and festive surprises to make the season brighter.',
    },
    {
      id: 3,
      image: Tech,
      bg: '#EEF5ED',
      tag: 'Latest Tech',
      title: 'Upgrade Your Gadgets',
      desc: 'Explore top-rated electronics and smart devices. Stay ahead with the newest features and exclusive offers on premium tech.',
    },
    {
      id: 4,
      image: Feast,
      bg: '#EEF5ED',
      tag: 'Holiday Hosting',
      title: 'Feasts & Gatherings',
      desc: 'Everything you need for the perfect holiday dinner party. From table settings to gourmet treats, host with confidence.',
    },
    {
      id: 5,
      image: SkinCare,
      bg: '#EEF5ED',
      tag: 'Self Care',
      title: 'Glow This Season',
      desc: 'Premium skincare essentials for a radiant you. Nourish, hydrate, and protect your skin with our expert-curated collection.',
    },
  ];

  useEffect(() => {
    const prevBg = document.body.style.backgroundColor;
    const prevTransition = document.body.style.transition;

    document.body.style.transition = 'background-color 0.5s ease';

    return () => {
      document.body.style.backgroundColor = prevBg;
      document.body.style.transition = prevTransition;
      document.documentElement.style.removeProperty('--hero-accent');
    };
  }, []);

  const handleCardEnter = (color) => {
    if (window.matchMedia('(hover: none)').matches) return;
    document.body.style.backgroundColor = color;
    document.documentElement.style.setProperty('--hero-accent', color);
  };

  const handleCardLeave = () => {
    document.body.style.backgroundColor = '';
  };


  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const navbar =
      document.querySelector('header.navbar') ||
      document.querySelector('header');

    const updateHeroHeight = () => {
      const viewportHeight = window.visualViewport
        ? window.visualViewport.height
        : window.innerHeight;

      
      const topOffset = wrapper.getBoundingClientRect().top + window.scrollY;
      const bottomGap = 12;

      const availableHeight = Math.max(
        260,
        Math.floor(viewportHeight - topOffset - bottomGap)
      );

     
    };

    updateHeroHeight();

    const resizeObserver = new ResizeObserver(updateHeroHeight);
    if (navbar) resizeObserver.observe(navbar);

    window.addEventListener('resize', updateHeroHeight);
    window.addEventListener('orientationchange', updateHeroHeight);
    window.addEventListener('load', updateHeroHeight);
    window.visualViewport?.addEventListener('resize', updateHeroHeight);

    return () => {
      resizeObserver.disconnect();

      window.removeEventListener('resize', updateHeroHeight);
      window.removeEventListener('orientationchange', updateHeroHeight);
      window.removeEventListener('load', updateHeroHeight);
      window.visualViewport?.removeEventListener('resize', updateHeroHeight);
    };
  }, []);

  const handleCarouselScroll = (event) => {
    const container = event.currentTarget;
    const cardWidth = container.clientWidth;

    if (!cardWidth) return;

    const index = Math.round(container.scrollLeft / cardWidth);
    setActiveIndex(Math.min(Math.max(index, 0), cardsData.length - 1));
  };

  const goToSlide = (index) => {
    const container = wrapperRef.current?.querySelector('.accordion-container');
    if (!container) return;

    container.scrollTo({
      left: index * container.clientWidth,
      behavior: 'smooth',
    });
    setActiveIndex(index);
  };

  return (
    <section className="accordion-wrapper" ref={wrapperRef}>
      <div
        className="accordion-container"
        onScroll={handleCarouselScroll}
        onMouseLeave={handleCardLeave}
      >
        {cardsData.map((card) => (
          <div
            className="accordion-panel"
            key={card.id}
            onMouseEnter={() => handleCardEnter(card.bg)}
          >
            <img src={card.image} alt={card.title} className="accordion-img" onClick={()=>navigate("/productdetails")} />

            <div className="accordion-overlay"></div>

            <div className="accordion-content">
              <h3 className="accordion-title accordion-title--top"></h3>

              <div className="accordion-bottom-content">
                <h3 className="accordion-title accordion-title--bottom">
                  {card.title}
                </h3>
                <span className="accordion-tag">{card.tag}</span>
                <p className="accordion-desc">{card.desc}</p>
                <button className="accordion-btn">Discover</button>
              </div>
            </div>

            <div className="vertical-title">
              <span>{card.tag}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="accordion-dots">
        {cardsData.map((card, index) => (
          <button
            key={card.id}
            type="button"
            className={`accordion-dot ${activeIndex === index ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={activeIndex === index ? 'true' : undefined}
          />
        ))}
      </div>
    </section>
  );
}

export default HeroSection;