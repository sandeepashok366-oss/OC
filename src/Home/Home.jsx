import React, { useState, useEffect, useRef } from 'react'
import Header from '../Layout/Header'
import Footer from '../Layout/Footer'
import Product from './Product'
import CardGroup from './CardGroup'
import HeroSection from './HeroSection'
import './Home.css'



import CatIcon from "../assets/BagTIcon.png"
//categories
import Bags from "../assets/Categories/Bags1.png";
import Beauty from "../assets/Categories/Beauty1.png";
import Electronic from "../assets/Categories/Electronic1.png";
import Fashion from "../assets/Categories/Fashion1.png";
import Groiceries from "../assets/Categories/Groiceries1.png";
import Kitchen from "../assets/Categories/Kitchen1.png";
import Sports from "../assets/Categories/Sports1.png";
import Toys from "../assets/Categories/Toy1.png";
import { useNavigate } from 'react-router-dom'

/* =========================================
   SERVICES (TRUST STRIP)
   ========================================= */

/* ---------- 1. Shield ---------- */
const ShieldIcon = () => (
  <svg className="tt-ico" viewBox="0 0 64 64" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <defs>
      <linearGradient id="tt-g1" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" style={{ stopColor: "var(--a2)" }} />
        <stop offset="1" style={{ stopColor: "var(--a1)" }} />
      </linearGradient>
      <linearGradient id="tt-f1" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" style={{ stopColor: "var(--a2)", stopOpacity: 0.55 }} />
        <stop offset="1" style={{ stopColor: "var(--a1)", stopOpacity: 0.15 }} />
      </linearGradient>
      <clipPath id="tt-c1">
        <path d="M32 6L52 13V30C52 43 43 53 32 58C21 53 12 43 12 30V13Z" />
      </clipPath>
    </defs>
    <path d="M32 6L52 13V30C52 43 43 53 32 58C21 53 12 43 12 30V13Z" fill="url(#tt-f1)" stroke="url(#tt-g1)" strokeWidth="3.5" />
    <g clipPath="url(#tt-c1)">
      <g className="tt-shineg">
        <rect x="-8" y="0" width="12" height="64" fill="#fff" opacity=".75" transform="skewX(-20)" />
      </g>
    </g>
    <path className="tt-run" pathLength="100" d="M32 6L52 13V30C52 43 43 53 32 58C21 53 12 43 12 30V13Z" stroke="#fff" strokeWidth="3.5" />
    <path className="tt-pop" d="M22 32L29 39L42 24" stroke="url(#tt-g1)" strokeWidth="4.5" />
  </svg>
);

/* ---------- 2. Truck ---------- */
const TruckIcon = () => (
  <svg className="tt-ico" viewBox="0 0 64 64" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <defs>
      <linearGradient id="tt-g2" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" style={{ stopColor: "var(--a2)" }} />
        <stop offset="1" style={{ stopColor: "var(--a1)" }} />
      </linearGradient>
      <linearGradient id="tt-f2" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" style={{ stopColor: "var(--a2)", stopOpacity: 0.6 }} />
        <stop offset="1" style={{ stopColor: "var(--a1)", stopOpacity: 0.18 }} />
      </linearGradient>
    </defs>
    <path className="tt-speed" d="M2 27H9" stroke="url(#tt-g2)" strokeWidth="3" />
    <path className="tt-speed tt-s2" d="M0 34H8" stroke="url(#tt-g2)" strokeWidth="3" />
    <path className="tt-speed tt-s3" d="M3 41H9" stroke="url(#tt-g2)" strokeWidth="3" />
    <g className="tt-truck">
      <rect x="12" y="19" width="30" height="25" rx="3.5" fill="url(#tt-f2)" stroke="url(#tt-g2)" strokeWidth="3.5" />
      <path d="M42 28H51L58 36V44H42Z" fill="url(#tt-f2)" stroke="url(#tt-g2)" strokeWidth="3.5" />
      <path d="M46 31.5H50L53.5 36H46Z" fill="#fff" opacity=".85" />
      <g className="tt-wheel">
        <circle cx="23" cy="46" r="6" fill="#fff" stroke="url(#tt-g2)" strokeWidth="3" />
        <path d="M23 42.5V49.5M19.5 46H26.5" stroke="url(#tt-g2)" strokeWidth="1.8" />
      </g>
      <g className="tt-wheel">
        <circle cx="50" cy="46" r="6" fill="#fff" stroke="url(#tt-g2)" strokeWidth="3" />
        <path d="M50 42.5V49.5M46.5 46H53.5" stroke="url(#tt-g2)" strokeWidth="1.8" />
      </g>
    </g>
  </svg>
);

/* ---------- 3. Returns box ---------- */
const BoxIcon = () => (
  <svg className="tt-ico" viewBox="0 0 64 64" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <defs>
      <linearGradient id="tt-g3" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" style={{ stopColor: "var(--a2)" }} />
        <stop offset="1" style={{ stopColor: "var(--a1)" }} />
      </linearGradient>
      <linearGradient id="tt-f3" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" style={{ stopColor: "var(--a2)", stopOpacity: 0.65 }} />
        <stop offset="1" style={{ stopColor: "var(--a1)", stopOpacity: 0.2 }} />
      </linearGradient>
    </defs>
    <g className="tt-orbit">
      <path d="M32 6A26 26 0 0 1 58 32" stroke="url(#tt-g3)" strokeWidth="3.5" />
      <path d="M53.5 28L58 33L62.5 28" stroke="url(#tt-g3)" strokeWidth="3.5" />
      <path d="M32 58A26 26 0 0 1 6 32" stroke="url(#tt-g3)" strokeWidth="3.5" />
      <path d="M1.5 36L6 31L10.5 36" stroke="url(#tt-g3)" strokeWidth="3.5" />
    </g>
    <g transform="translate(8 8) scale(.75)">
      <path d="M10 19V43L32 56V30Z" fill="url(#tt-f3)" stroke="url(#tt-g3)" strokeWidth="4" />
      <path d="M54 19V43L32 56V30Z" fill="url(#tt-f3)" stroke="url(#tt-g3)" strokeWidth="4" />
      <path className="tt-lid" d="M32 8L54 19L32 30L10 19Z" fill="#fff" fillOpacity=".8" stroke="url(#tt-g3)" strokeWidth="4" />
    </g>
  </svg>
);

/* ---------- 4. Card + lock ---------- */
const CardIcon = () => (
  <svg className="tt-ico" viewBox="0 0 64 64" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <defs>
      <linearGradient id="tt-g4" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" style={{ stopColor: "var(--a2)" }} />
        <stop offset="1" style={{ stopColor: "var(--a1)" }} />
      </linearGradient>
      <linearGradient id="tt-f4" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" style={{ stopColor: "var(--a2)", stopOpacity: 0.6 }} />
        <stop offset="1" style={{ stopColor: "var(--a1)", stopOpacity: 0.18 }} />
      </linearGradient>
      <clipPath id="tt-c4">
        <rect x="4" y="12" width="48" height="32" rx="5" />
      </clipPath>
    </defs>
    <rect x="4" y="12" width="48" height="32" rx="5" fill="url(#tt-f4)" stroke="url(#tt-g4)" strokeWidth="3.5" />
    <rect x="4" y="20" width="48" height="6" fill="url(#tt-g4)" opacity=".55" />
    <path d="M10 35H22M10 39.5H17" stroke="url(#tt-g4)" strokeWidth="3" />
    <g clipPath="url(#tt-c4)">
      <g className="tt-shimg">
        <rect x="-6" y="8" width="10" height="40" fill="#fff" opacity=".75" transform="skewX(-20)" />
      </g>
    </g>
    <path className="tt-shackle" d="M43 37V32A6 6 0 0 1 55 32V37" stroke="url(#tt-g4)" strokeWidth="3.5" />
    <rect x="38" y="36" width="22" height="18" rx="4" fill="#fff" fillOpacity=".92" stroke="url(#tt-g4)" strokeWidth="3.5" />
    <circle cx="49" cy="43.5" r="2.4" fill="url(#tt-g4)" />
    <path d="M49 45V49" stroke="url(#tt-g4)" strokeWidth="2.4" />
  </svg>
);

/* ---------- 5. AI headset ---------- */
const HeadsetIcon = () => (
  <svg className="tt-ico" viewBox="0 0 64 64" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <defs>
      <linearGradient id="tt-g5" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" style={{ stopColor: "var(--a2)" }} />
        <stop offset="1" style={{ stopColor: "var(--a1)" }} />
      </linearGradient>
      <linearGradient id="tt-f5" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" style={{ stopColor: "var(--a2)", stopOpacity: 0.65 }} />
        <stop offset="1" style={{ stopColor: "var(--a1)", stopOpacity: 0.2 }} />
      </linearGradient>
    </defs>
    <circle className="tt-ring" cx="32" cy="30" r="4" stroke="url(#tt-g5)" strokeWidth="1.6" />
    <circle className="tt-ring tt-r2" cx="32" cy="30" r="4" stroke="url(#tt-g5)" strokeWidth="1.6" />
    <path d="M12 38V30A20 20 0 0 1 52 30V38" stroke="url(#tt-g5)" strokeWidth="3.5" />
    <rect x="8" y="36" width="9" height="14" rx="4.5" fill="url(#tt-f5)" stroke="url(#tt-g5)" strokeWidth="3.2" />
    <rect x="47" y="36" width="9" height="14" rx="4.5" fill="url(#tt-f5)" stroke="url(#tt-g5)" strokeWidth="3.2" />
    <path d="M51.5 50C51.5 57 45 58 38 58" stroke="url(#tt-g5)" strokeWidth="3.2" />
    <circle className="tt-mic" cx="35.5" cy="58" r="2.6" fill="url(#tt-g5)" />
    <path className="tt-spark" d="M32 22L34 28L40 30L34 32L32 38L30 32L24 30L30 28Z" fill="url(#tt-g5)" stroke="url(#tt-g5)" strokeWidth="1.5" />
  </svg>
);

const features = [
  { icon: <ShieldIcon />, title: "Verified Quality", description: "Curated & reliable products", a1: "#0d9488", a2: "#5eead4" },
  { icon: <TruckIcon />, title: "Reliable Delivery", description: "Across India", a1: "#2563eb", a2: "#7dd3fc" },
  { icon: <BoxIcon />, title: "Easy Returns", description: "Hassle-free & quick", a1: "#ea580c", a2: "#fcd34d" },
  { icon: <CardIcon />, title: "Secure Payments", description: "100% safe & protected", a1: "#16a34a", a2: "#86efac" },
  { icon: <HeadsetIcon />, title: "AI-Powered Support", description: "Instant help, 24×7", a1: "#e11d48", a2: "#fda4af" }
];

// Duplicated list: used for the infinite auto-scroll on mobile.
// On desktop/tablet, CSS hides every item after the 5th one.
const loopFeatures = [...features, ...features];

const Services = () => {
  return (
    <div className="trust-container">
      <div className="trust-track">
        {loopFeatures.map((item, index) => (
          <div
            className="trust-item"
            key={index}
            aria-hidden={index >= features.length ? "true" : undefined}
            style={{ "--a1": item.a1, "--a2": item.a2 }}
          >
            <div className="trust-icon">
              <i className="tt-sat" />
              {item.icon}
            </div>

            <div className="trust-content">
              <h4>{item.title}</h4>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* =========================================
   CATEGORIES
   ========================================= */

/* =========================================
   CATEGORIES
   ========================================= */

// 
const categoriesData = [
  { name: "Dress", img: Fashion },
  { name: "Bags", img: Bags },
  { name: "Headphones", img: Electronic },
  { name: "Kettle", img: Kitchen },
  { name: "Honey", img: Groiceries },
  { name: "Perfume", img: Beauty },
  { name: "Dumbbells", img: Sports },
  { name: "Wooden Horse", img: Toys },
];


function Categories() {
  const gridRef = useRef(null);
const navigate = useNavigate();
  useEffect(() => {
    const el = gridRef.current;
    const onWheel = (e) => {
      const max = el.scrollWidth - el.clientWidth;
      const canMove =
        (e.deltaY > 0 && el.scrollLeft < max - 1) ||
        (e.deltaY < 0 && el.scrollLeft > 0);
      if (canMove) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  return (
    <section className="catx-section">
      <div className="catx-head">
    <img src={CatIcon} alt="" />
    <h2 onClick={()=>navigate("/productdetails")}>Shop by Products</h2>
  </div>
      
    
       
      <div className="catx-grid" ref={gridRef}>
        {categoriesData.map((item, i) => (
          <article className="catx-card" key={item.name}>
            <div className="catx-notch">
              <button type="button" className="catx-arrow" aria-label={`Open ${item.name}`}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 18L18 6M9 6h9v9" />
                </svg>
              </button>
            </div>

            <img
              className="catx-img"
              src={item.img}
              alt={item.name}
              draggable={false}
            
            />

            <div className="catx-panel">
              <h3>{item.name}</h3>
             
            </div>
          </article>
        ))}
      </div>
       
    </section>
  );
}


// function Categories() {
  
//   const gridRef = useRef(null);

//   useEffect(() => {
//     const el = gridRef.current;
//     const onWheel = (e) => {
//       const max = el.scrollWidth - el.clientWidth;
//       const canMove =
//         (e.deltaY > 0 && el.scrollLeft < max - 1) ||
//         (e.deltaY < 0 && el.scrollLeft > 0);
//       if (canMove) {
//         e.preventDefault();
//         el.scrollLeft += e.deltaY;
//       }
//     };
//     el.addEventListener("wheel", onWheel, { passive: false });
//     return () => el.removeEventListener("wheel", onWheel);
//   }, []);


//   const moveCursor = (e) => {
//     const card = e.currentTarget;
//     const box = card.getBoundingClientRect();
//     card.style.setProperty("--x", `${e.clientX - box.left}px`);
//     card.style.setProperty("--y", `${e.clientY - box.top}px`);
//   };

//   return (
//     <section className="catx-section" >
//       <div className="catx-grid" ref={gridRef}>
//         {categoriesData.map((item, i) => (
//           <article className="catx-card" key={item.name} onMouseMove={moveCursor}>
//             <div className="catx-notch">
//               <button type="button" className="catx-arrow" aria-label={`Open ${item.name}`}>
//                 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
//                   <path d="M6 18L18 6M9 6h9v9" />
//                 </svg>
//               </button>
//             </div>

//             <img
//               className="catx-img"
//               src={item.img}
//               alt={item.name}
//               style={{ animationDelay: `${i * -0.8}s` }}
//             />
// <span className="catx-view" aria-hidden="true">View</span>
//             <div className="catx-panel">
//               <h3>{item.name}</h3>
             
//             </div>
//           </article>
//         ))}
//       </div>
//     </section>
//   );
// }
/* =========================================
   HOME
   ========================================= */

function Home() {
  return (
    <div>
        {/* header */}
        <Header/>
        {/* hero  */}
        <HeroSection/>
        {/* services */}
        <Services/>

        {/* categories */}
        <Categories/>

        {/* cardgroup */}
        <CardGroup/>
        {/* product */}
        <Product/>
        {/* footer */}
        <Footer/>

    </div>
  )
}

export default Home