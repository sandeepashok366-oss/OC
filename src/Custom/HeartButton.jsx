import React, { useState } from "react";
import "./HeartButton.css";

function HeartButton({ initialLiked = false, onToggle }) {
  const [isLiked, setIsLiked] = useState(initialLiked);
  const [particles, setParticles] = useState([]);
  const [pop, setPop] = useState(false);

  const handleClick = (e) => {
    e.stopPropagation(); 
    const nextLiked = !isLiked;
    setIsLiked(nextLiked);
    if (onToggle) onToggle(nextLiked);

    
    setPop(true);
    setTimeout(() => setPop(false), 350);

   
    const colors = ["#ef4444", "#f97316", "#ec4899", "#f43f5e", "#fb7185"];
    const newParticles = Array.from({ length: 8 }).map((_, i) => {
      const angle = (i / 8) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
      const distance = 20 + Math.random() * 18; // kitna door jayenge

      return {
        id: `${Date.now()}-${i}-${Math.random()}`,
        tx: Math.cos(angle) * distance,
        ty: Math.sin(angle) * distance,
        size: 4 + Math.random() * 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        isTinyHeart: i % 2 === 0,
      };
    });

    setParticles((prev) => [...prev, ...newParticles]);
  };

  
  const removeParticle = (id) => {
    setParticles((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div className="heart-btn-wrapper">
      <button
        type="button"
        className={`heart-btn ${isLiked ? "is-liked" : ""}`}
        onClick={handleClick}
        aria-label={isLiked ? "Remove from wishlist" : "Add to wishlist"}
      >
        <svg
          className={`heart-icon ${pop ? "heart-pop" : ""}`}
          viewBox="0 0 24 24"
          width="24"
          height="24"
          fill={isLiked ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      </button>

      {/* Burst / Blow particles */}
      {particles.map((p) => (
        <span
          key={p.id}
          className={`heart-particle ${p.isTinyHeart ? "tiny-heart" : ""}`}
          style={{
            "--tx": `${p.tx}px`,
            "--ty": `${p.ty}px`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.isTinyHeart ? "transparent" : p.color,
            color: p.color,
          }}
          onAnimationEnd={() => removeParticle(p.id)}
        >
          {p.isTinyHeart && "♥"}
        </span>
      ))}
    </div>
  );
}

export default HeartButton;