import { useEffect, useRef, useState } from "react";
import "./BuyNowButton.css";

export default function BuyNowButton({ onBuy }) {
  const [step, setStep] = useState("");
  const timers = useRef([]);

  // component hatne par timers band karein
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const handleBuy = () => {
    // 1. Button truck mein badlega
    setStep("to-truck");

    timers.current = [
      // 2. 1 second baad truck aage jayega
      setTimeout(() => setStep("to-truck drive"), 1000),
      // 3. Phir Order button tick ke saath
      setTimeout(() => setStep("to-truck drive done"), 2400),

      
      setTimeout(() => onBuy?.(), 3400),
    ];
  };

  const handleReset = () => setStep("");

  return (
    <div className="wrapper">
      <div className={`stage ${step}`}>

        {/* Buy Now button */}
        <button
          type="button"
          className="btn buy"
          onClick={handleBuy}
          disabled={step !== ""}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
               strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="8" width="18" height="4" rx="1"/>
            <path d="M5 12v9h14v-9M12 8v13"/>
            <path d="M12 8C10 3 5 3 6.500 6.500 7.500 8 12 8 12 8zM12 8c2-5 7-5 5.500-1.500C16.500 8 12 8 12 8z"/>
          </svg>
          Buy Now
        </button>

        {/* Truck */}
        <svg className="truck" viewBox="0 0 180 90" aria-hidden="true">
          {/* cargo box */}
          <rect x="5" y="10" width="112" height="58" rx="8" fill="#2563eb"/>
          <rect x="5" y="10" width="112" height="12" rx="6" fill="#60a5fa"/>
          {/* gift on cargo */}
          <g stroke="#fff" strokeWidth="3" fill="none" strokeLinejoin="round">
            <rect x="46" y="34" width="30" height="8"/>
            <path d="M49 42v18h24V42M61 34v26"/>
            <path d="M61 34c-4-10-15-6-8 0zM61 34c4-10 15-6 8 0z"/>
          </g>
          {/* cabin */}
          <path d="M121 28h28l23 23v17h-51z" fill="#1e3a8a"/>
          <path d="M128 34h18l15 16h-33z" fill="#dbeafe"/>
          <rect x="167" y="57" width="7" height="7" rx="2" fill="#fde047"/>
          {/* wheels */}
          <g className="wheel">
            <circle cx="38" cy="70" r="13" fill="#1f2937"/>
            <circle cx="38" cy="70" r="5" fill="#d1d5db"/>
            <path d="M38 59v22M27 70h22" stroke="#d1d5db" strokeWidth="2"/>
          </g>
          <g className="wheel">
            <circle cx="146" cy="70" r="13" fill="#1f2937"/>
            <circle cx="146" cy="70" r="5" fill="#d1d5db"/>
            <path d="M146 59v22M135 70h22" stroke="#d1d5db" strokeWidth="2"/>
          </g>
        </svg>

        {/* Order button with tick */}
        <button
          type="button"
          className="btn order"
          onClick={handleReset}
          tabIndex={step.includes("done") ? 0 : -1}
        >
          Order
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"
               strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="10.500" strokeWidth="2"/>
            <path className="tick" d="M7 12.500l3.500 3.500 7-7.500"/>
          </svg>
        </button>

      </div>
    </div>
  );
}