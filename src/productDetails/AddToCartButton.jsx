import { useEffect, useRef, useState } from "react";
import "./AddToCartButton.css";

export default function AddToCartButton({ image, quantity = 1, onAdd }) {
  const [step, setStep] = useState(""); 
  const timers = useRef([]);

  // component hatne par timers band karein
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const handleAdd = () => {
    if (step) return;
    onAdd?.(quantity);
    setStep("run");
    
    timers.current = [
      setTimeout(() => setStep("done"), 2400),
      setTimeout(() => setStep(""), 4400),
    ];
  };

  return (
    <button type="button" className={`atc ${step}`} onClick={handleAdd}>
      <span className="atc-label">Add to Cart</span>

      {step === "run" && (
        <span className="atc-mover" aria-hidden="true">
          {/* <img className="atc-item" src={image} alt="" /> */}

                    {image && <img className="atc-item" src={image} alt="" />}
          <svg className="atc-cart" viewBox="0 0 48 40">
            <path d="M2 4h7l3 6" fill="none" stroke="#111" strokeWidth="3" strokeLinecap="round" />
            <path d="M11 10h34l-5 18H17z" fill="#fff" stroke="#111" strokeWidth="3" strokeLinejoin="round" />
            <circle cx="20" cy="35" r="4" fill="#111" />
            <circle cx="37" cy="35" r="4" fill="#111" />
          </svg>
          <span className="atc-badge">×{quantity}</span>
        </span>
      )}

      <span className="atc-added" aria-live="polite">
        {step === "done" && (
          <>
            Added
            <svg viewBox="0 0 24 24">
              <path d="M4 12.5l5 5L20 6.5" />
            </svg>
          </>
        )}
      </span>
    </button>
  );
}