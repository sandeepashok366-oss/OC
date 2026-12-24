import { useEffect } from "react";
import { createPortal } from "react-dom";
import "./ImageModal.css";

export default function ImageModal({ images, activeImage, onSelect, title, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden"; 
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = oldOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return createPortal(
    <div className="im-overlay" onClick={onClose}>
      <div
        className="im-box"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="im-close" onClick={onClose} aria-label="Close">
          ✕
        </button>

        <div className="im-tab">IMAGES</div>

        <div className="im-body">
          <div className="im-main">
            <img src={activeImage} alt={title} />
          </div>

          <div className="im-side">
            <h2>{title}</h2>
            <div className="im-thumbs">
              {images.map((image, index) => (
                <button
                  type="button"
                  key={image}
                  className={image === activeImage ? "active" : ""}
                  onClick={() => onSelect(image)}
                >
                  <img src={image} alt={`Photo ${index + 1}`} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}