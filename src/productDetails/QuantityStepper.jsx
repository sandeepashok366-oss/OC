import { useState } from "react";
import "./QuantityStepper.css";

export default function QuantityStepper({ value, onChange, min = 1, max = 10 }) {
  const [anim, setAnim] = useState(null); // { prev, dir }

  const change = (delta) => {
    const next = value + delta;
    if (next < min || next > max) return;
    setAnim({ prev: value, dir: delta > 0 ? "up" : "down" });
    onChange(next);
  };

  return (
    <div className="qty">
      <button type="button" onClick={() => change(-1)} disabled={value <= min}
              aria-label="Quantity kam karein">
        −
      </button>

      <div className={`qty-window ${anim ? anim.dir : ""}`} aria-live="polite">
        {/* purana number bahar jata hai */}
        {anim && (
          <span key={`old-${anim.prev}-${value}`} className="qty-old" aria-hidden="true">
            {anim.prev}
          </span>
        )}
        {/* naya number andar aata hai */}
        <span key={value} className="qty-new">{value}</span>
      </div>

      <button type="button" onClick={() => change(1)} disabled={value >= max}
              aria-label="Quantity badhayein">
        +
      </button>
    </div>
  );
}