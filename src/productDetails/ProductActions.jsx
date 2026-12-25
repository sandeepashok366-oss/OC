import { useEffect, useRef, useState } from "react";

const MIN_QTY = 1; 
const MAX_QTY = 10;

/* ================= Quantity ================= */
function QuantityStepper({ value, onChange }) {
  const [anim, setAnim] = useState(null); // { prev, dir }

  const change = (delta) => {
    const next = value + delta;
    if (next < MIN_QTY || next > MAX_QTY) return;
    setAnim({ prev: value, dir: delta > 0 ? "up" : "down" });
    onChange(next);
  };

  return (
    <div className="pa-qty">
      <span className="pa-qty-title">Quantity</span>
      <div className="pa-qty-controls">
        <button type="button" className="pa-qty-btn" onClick={() => change(-1)}
                disabled={value <= MIN_QTY} aria-label="Quantity kam karein">
          −
        </button>

        <div className={`pa-qty-window ${anim ? anim.dir : ""}`} aria-live="polite">
          {/* purana number bahar jata hai */}
          {anim && (
            <span key={`old-${anim.prev}-${value}`} className="pa-qty-old" aria-hidden="true">
              {anim.prev}
            </span>
          )}
          {/* naya number andar aata hai */}
          <span key={value} className="pa-qty-new">{value}</span>
        </div>

        <button type="button" className="pa-qty-btn" onClick={() => change(1)}
                disabled={value >= MAX_QTY} aria-label="Quantity badhayein">
          +
        </button>
      </div>
    </div>
  );
}

/* ================= Add to Cart ================= */
function AddToCartButton({ image, quantity }) {
  const [step, setStep] = useState(""); // "", "run", "done"
  const timers = useRef([]);

  // component hatne par timers band karein
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const handleAdd = () => {
    if (step) return;
    setStep("run");
    timers.current = [
      setTimeout(() => setStep("done"), 2400),
      setTimeout(() => setStep(""), 4400),
    ];
  };

  return (
    <button type="button" className={`pa-atc ${step}`} onClick={handleAdd}>
      <span className="pa-atc-label">Add To Cart</span>

      {step === "run" && (
        <span className="pa-atc-mover" aria-hidden="true">
          <img className="pa-atc-item" src={image} alt="" />
          <svg className="pa-atc-cart" viewBox="0 0 48 40">
            <path d="M2 4h7l3 6" fill="none" stroke="#111" strokeWidth="3" strokeLinecap="round" />
            <path d="M11 10h34l-5 18H17z" fill="#fff" stroke="#111" strokeWidth="3" strokeLinejoin="round" />
            <circle cx="20" cy="35" r="4" fill="#111" />
            <circle cx="37" cy="35" r="4" fill="#111" />
          </svg>
          <span className="pa-atc-badge">×{quantity}</span>
        </span>
      )}

      <span className="pa-atc-added" aria-live="polite">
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

/* ================= Buy Now ================= */
function BuyNowButton() {
  const [step, setStep] = useState("");
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const handleBuy = () => {
    // 1. Button truck mein badlega
    setStep("to-truck");
    timers.current = [
      // 2. 1 second baad truck aage jayega
      setTimeout(() => setStep("to-truck drive"), 1000),
      // 3. Phir Order button tick ke saath
      setTimeout(() => setStep("to-truck drive done"), 2400),
    ];
  };

  return (
    <div className={`pa-stage ${step}`}>
      <button type="button" className="pa-btn pa-buy" onClick={handleBuy} disabled={step !== ""}>
        Buy Now
      </button>

      <svg className="pa-truck" viewBox="0 0 180 90" aria-hidden="true">
        <rect x="5" y="10" width="112" height="58" rx="8" fill="#2563eb" />
        <rect x="5" y="10" width="112" height="12" rx="6" fill="#60a5fa" />
        <g stroke="#fff" strokeWidth="3" fill="none" strokeLinejoin="round">
          <rect x="46" y="34" width="30" height="8" />
          <path d="M49 42v18h24V42M61 34v26" />
          <path d="M61 34c-4-10-15-6-8 0zM61 34c4-10 15-6 8 0z" />
        </g>
        <path d="M121 28h28l23 23v17h-51z" fill="#1e3a8a" />
        <path d="M128 34h18l15 16h-33z" fill="#dbeafe" />
        <rect x="167" y="57" width="7" height="7" rx="2" fill="#fde047" />
        <g className="pa-wheel">
          <circle cx="38" cy="70" r="13" fill="#1f2937" />
          <circle cx="38" cy="70" r="5" fill="#d1d5db" />
          <path d="M38 59v22M27 70h22" stroke="#d1d5db" strokeWidth="2" />
        </g>
        <g className="pa-wheel">
          <circle cx="146" cy="70" r="13" fill="#1f2937" />
          <circle cx="146" cy="70" r="5" fill="#d1d5db" />
          <path d="M146 59v22M135 70h22" stroke="#d1d5db" strokeWidth="2" />
        </g>
      </svg>

      <button type="button" className="pa-btn pa-order" onClick={() => setStep("")}
              tabIndex={step.includes("done") ? 0 : -1}>
        Order
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"
             strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10.5" strokeWidth="2" />
          <path className="pa-tick" d="M7 12.5l3.5 3.5 7-7.5" />
        </svg>
      </button>
    </div>
  );
}

/* ================= Teeno ek saath ================= */
export default function ProductActions({ image, quantity, onQuantityChange }) {
  return (
    <div className="pa">
      <style>{styles}</style>
      <QuantityStepper value={quantity} onChange={onQuantityChange} />
      <AddToCartButton image={image} quantity={quantity} />
      <BuyNowButton />
    </div>
  );
}

/* ================= CSS ================= */
const styles = `
.pa { display: flex; flex-direction: column; gap: 12px; width: 100%; color: #111; }
.pa *, .pa *::before, .pa *::after { box-sizing: border-box; }
.pa button { font-family: inherit; }

/* Quantity */
.pa-qty { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; margin-bottom: 18px; }
.pa-qty-title { font-size: 14px; font-weight: 700; }
.pa-qty-controls { display: flex; align-items: center; gap: 8px; }
.pa-qty-btn {
  width: 30px; height: 30px; padding: 0; border: none; border-radius: 4px;
  background: #f3f3f3; color: #111; font-size: 22px; line-height: 1; cursor: pointer;
  transition: transform .15s, opacity .2s;
}
.pa-qty-btn:active { transform: scale(.85); }
.pa-qty-btn:disabled { opacity: .35; cursor: not-allowed; }
.pa-qty-window {
  position: relative; width: 40px; height: 32px; overflow: hidden;
  border: 1px solid #ccc; border-radius: 4px; font-size: 15px;
}
.pa-qty-window span { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; }
.pa-qty-old { opacity: 0; }
.pa-qty-window.up .pa-qty-new   { animation: pa-in-bottom .3s ease; }
.pa-qty-window.up .pa-qty-old   { animation: pa-out-top .3s ease; }
.pa-qty-window.down .pa-qty-new { animation: pa-in-top .3s ease; }
.pa-qty-window.down .pa-qty-old { animation: pa-out-bottom .3s ease; }

/* Add to Cart */
.pa-atc {
  position: relative; width: 100%; height: 60px; overflow: hidden;
  border: 2px solid #183a57; border-radius: 4px; background: #fff;
  color: #183a57; font-size: 16px; font-weight: 700; cursor: pointer;
  transition: background .3s, transform .15s;
}
.pa-atc:active { transform: translateY(1px); }
.pa-atc.run .pa-atc-label, .pa-atc.done .pa-atc-label { opacity: 0; }
.pa-atc.done { background: #16a34a; border-color: #16a34a; color: #fff; }
.pa-atc-mover {
  position: absolute; top: 0; left: -70px; width: 48px; height: 100%;
  animation: pa-drive 2.4s ease-in-out forwards;
}
.pa-atc-cart {
  position: absolute; left: 0; bottom: 6px; width: 48px; height: 40px; z-index: 2;
  animation: pa-bounce .35s 1.35s ease;
}
.pa-atc-item {
  position: absolute; left: 18px; top: -34px; width: 20px; height: 28px; object-fit: cover;
  animation: pa-drop .65s .75s cubic-bezier(.5, 0, 1, 1) forwards;
}
.pa-atc-badge {
  position: absolute; right: -8px; top: 4px; z-index: 3; font-size: 13px;
  opacity: 0; animation: pa-show .2s 1.4s forwards;
}
.pa-atc-added { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; gap: 8px; }
.pa-atc-added svg {
  width: 26px; height: 26px; fill: none; stroke: #fff; stroke-width: 3;
  stroke-dasharray: 30; stroke-dashoffset: 30; animation: pa-draw .5s .15s ease forwards;
}

/* Buy Now + truck + Order */
.pa-stage { position: relative; width: 100%; height: 60px; overflow: hidden; }
.pa-btn {
  position: absolute; inset: 0; width: 100%; height: 100%; border: none; border-radius: 4px;
  display: flex; align-items: center; justify-content: center; gap: 10px;
  color: #fff; font-size: 16px; font-weight: 700; cursor: pointer;
  transition: transform .15s, opacity .3s, filter .2s;
}
.pa-btn:hover { filter: brightness(1.12); }
.pa-buy { background: #183a57; }
.pa-order { background: #16a34a; opacity: 0; transform: scale(.3); pointer-events: none; }
.pa-order svg { width: 24px; height: 24px; }
.pa-truck {
  position: absolute; top: 0; left: calc(50% - 60px); width: 120px; height: 60px;
  opacity: 0; transform: scale(.3); pointer-events: none;
}
.pa-wheel { transform-box: fill-box; transform-origin: center; }
.pa-stage.to-truck .pa-buy { opacity: 0; transform: scale(.3); pointer-events: none; }
.pa-stage.to-truck .pa-truck {
  opacity: 1; transform: scale(1);
  transition: transform .4s cubic-bezier(.3, 1.6, .5, 1), opacity .3s;
}
.pa-stage.drive .pa-truck {
  opacity: 1; transform: translateX(100vw);
  transition: transform 1.4s cubic-bezier(.6, -0.2, .8, 1);
}
.pa-stage.drive .pa-wheel { animation: pa-spin .35s linear infinite; }
.pa-stage.done .pa-order {
  opacity: 1; transform: scale(1); pointer-events: auto;
  transition: transform .45s cubic-bezier(.3, 1.6, .5, 1), opacity .3s;
}
.pa-tick { stroke-dasharray: 30; stroke-dashoffset: 30; }
.pa-stage.done .pa-tick { animation: pa-draw .5s .35s ease forwards; }

@keyframes pa-in-bottom  { from { transform: translateY(100%); } }
@keyframes pa-in-top     { from { transform: translateY(-100%); } }
@keyframes pa-out-top    { from { opacity: 1; } to { opacity: 1; transform: translateY(-100%); } }
@keyframes pa-out-bottom { from { opacity: 1; } to { opacity: 1; transform: translateY(100%); } }
@keyframes pa-drive { 0% { left: -70px; } 28%, 70% { left: calc(50% - 24px); } 100% { left: calc(100% + 20px); } }
@keyframes pa-drop   { to { top: 26px; transform: rotate(360deg); } }
@keyframes pa-bounce { 40% { transform: translateY(5px); } 70% { transform: translateY(-3px); } }
@keyframes pa-show { to { opacity: 1; } }
@keyframes pa-draw { to { stroke-dashoffset: 0; } }
@keyframes pa-spin { to { transform: rotate(360deg); } }
`;