"use client";
import React, { useState, useRef, useEffect } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Jost:wght@300;400;500&display=swap');

  .pim-wrapper {
    display: flex;
    gap: 10px;
    align-items: flex-start;
    font-family: 'Jost', sans-serif;
  }

  /* Vertical thumbnail strip */
  .pim-thumbs {
    display: flex;
    flex-direction: column;
    gap: 8px;
    flex-shrink: 0;
  }
  .pim-thumb {
    width: 68px;
    height: 68px;
    object-fit: cover;
    border-radius: 3px;
    cursor: pointer;
    border: 2px solid transparent;
    transition: border-color 0.2s, box-shadow 0.2s;
    background: #F5EDE3;
    display: block;
  }
  .pim-thumb.active {
    border-color: #B8862A;
    box-shadow: 0 0 0 2px rgba(184,134,42,0.2);
  }
  .pim-thumb:hover:not(.active) { border-color: #D4C4B0; }

  /* Main image: zoom isi ke andar hota hai */
 .pim-main {
  flex: 1;
  min-width: 0;
  width: 100%;
  max-width: 520px;
  position: relative;
  background: #F5EDE3;
  border-radius: 4px;
  overflow: hidden;
  cursor: zoom-in;
  aspect-ratio: 1 / 1;
}

.pim-main img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
  user-select: none;
  -webkit-user-drag: none;
  transform: scale(1);
  transition: transform 0.25s ease;
  will-change: transform;
}
  .pim-main.zoomed { cursor: zoom-out; touch-action: none; }

  .pim-main.zoomed img { transform: scale(var(--zoom, 2.2)); }

  .pim-empty {
    width: 100%; height: 100%;
    display: flex; align-items: center; justify-content: center;
    color: #B0A090; font-size: 12px; letter-spacing: 1px; text-transform: uppercase;
  }

  /* Hint */
  .pim-hint {
    position: absolute;
    bottom: 12px;
    left: 50%;
    transform: translateX(-50%);
    background: rgba(44,26,14,0.65);
    color: #D4AF6A;
    font-size: 10px;
    letter-spacing: 1.5px;
    padding: 5px 12px;
    text-transform: uppercase;
    border-radius: 2px;
    pointer-events: none;
    backdrop-filter: blur(4px);
    white-space: nowrap;
    transition: opacity 0.2s;
  }
  .pim-main.zoomed .pim-hint { opacity: 0; }
  .pim-hint-touch { display: none; }

  @media (max-width: 900px) {
    .pim-wrapper { flex-direction: column-reverse; }
    .pim-thumbs { flex-direction: row; overflow-x: auto; max-width: 100%; }
    .pim-thumb { width: 60px; height: 60px; flex-shrink: 0; }
    .pim-main { width: 100%; flex: none; }
    .pim-hint-mouse { display: none; }
    .pim-hint-touch { display: inline; }
  }
`;

const ZOOM = 2.2; // magnification factor

const ProductImages = ({ images = [] }) => {
  const list = Array.isArray(images) ? images.filter(Boolean) : [];
  const [activeImage, setActiveImage] = useState(list[0] || "");
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 }); // transform-origin in %
  const mainRef = useRef(null);

  /* Agar images badle (doosra product) to pehli image par wapas aao */
  useEffect(() => {
    setActiveImage(list[0] || "");
    setZoomed(false);
  }, [images]); // eslint-disable-line react-hooks/exhaustive-deps

  const updateOrigin = (clientX, clientY) => {
    const rect = mainRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((clientX - rect.left) / rect.width) * 100;
    const y = ((clientY - rect.top) / rect.height) * 100;
    setOrigin({
      x: Math.max(0, Math.min(100, x)),
      y: Math.max(0, Math.min(100, y)),
    });
  };

  /* Desktop: hover par zoom, cursor ke saath move */
  const handleMouseEnter = (e) => {
    if (window.matchMedia("(hover: none)").matches) return;
    updateOrigin(e.clientX, e.clientY);
    setZoomed(true);
  };
  const handleMouseMove = (e) => {
    if (!zoomed || window.matchMedia("(hover: none)").matches) return;
    updateOrigin(e.clientX, e.clientY);
  };
  const handleMouseLeave = () => setZoomed(false);

  /* Mobile: tap se zoom on/off, zoom mein ungli se pan */
  const handleClick = (e) => {
    if (!window.matchMedia("(hover: none)").matches) return;
    updateOrigin(e.clientX, e.clientY);
    setZoomed((z) => !z);
  };
  const handleTouchMove = (e) => {
    if (!zoomed) return;
    const t = e.touches[0];
    updateOrigin(t.clientX, t.clientY);
  };

  return (
    <>
      <style>{styles}</style>
      <div className="pim-wrapper">

        {/* Thumbnails */}
        {list.length > 1 && (
          <div className="pim-thumbs">
            {list.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`view ${i + 1}`}
                className={`pim-thumb${activeImage === img ? " active" : ""}`}
                onClick={() => { setActiveImage(img); setZoomed(false); }}
              />
            ))}
          </div>
        )}

        {/* Main image (zoom isi par hota hai) */}
        <div
          className={`pim-main${zoomed ? " zoomed" : ""}`}
          ref={mainRef}
          style={{ "--zoom": ZOOM }}
          onMouseEnter={handleMouseEnter}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onClick={handleClick}
          onTouchMove={handleTouchMove}
        >
          {activeImage ? (
            <>
              <img
                src={activeImage}
                alt="product"
                draggable={false}
                style={{ transformOrigin: `${origin.x}% ${origin.y}%` }}
              />
              <span className="pim-hint">
                <span className="pim-hint-mouse">Hover to zoom</span>
                <span className="pim-hint-touch">Tap to zoom</span>
              </span>
            </>
          ) : (
            <div className="pim-empty">No image</div>
          )}
        </div>

      </div>
    </>
  );
};

export default ProductImages;