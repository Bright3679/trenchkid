import { useState } from "react";
import { SIZES, INR } from "../others/constants";

function tagClass(tag) {
  if (tag === "NEW DROP")  return "new";
  if (tag === "LOW STOCK") return "low";
  if (tag === "SOLD OUT")  return "sold";
  return "lim";
}

export default function ProductModal({ product, onClose, onAddToCart, setCursorBig }) {
  const [size, setSize] = useState("M");

  if (!product) return null;

  return (
    <>
      <div className="overlay" onClick={onClose} />
      <div className="modal-wrap">
        <div className="modal-box">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>

            {/* Image panel */}
            <div
              style={{
                background: `radial-gradient(circle at 50% 50%, ${product.color}12, #0d0d0d)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 130,
                minHeight: 500,
                position: "relative",
              }}
            >
              <div className="scanline" />
              <span style={{ filter: `drop-shadow(0 0 40px ${product.color}80)` }}>{product.emoji}</span>
              <div style={{ position: "absolute", bottom: 20, left: 20 }}>
                <span className={`tag ${tagClass(product.tag)}`}>{product.tag}</span>
              </div>
            </div>

            {/* Details panel */}
            <div style={{ padding: "52px 48px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <div style={{ fontFamily: "var(--mono)", fontSize: 9, letterSpacing: 3, color: "rgba(255,255,255,0.25)", marginBottom: 12 }}>
                TRENCHKID · SS25
              </div>
              <h2 style={{ fontFamily: "var(--display)", fontSize: 40, letterSpacing: 3, marginBottom: 12, lineHeight: 1.1 }}>
                {product.name}
              </h2>
              <div style={{ fontFamily: "var(--mono)", fontSize: 22, color: product.color, marginBottom: 20 }}>
                ₹{INR(product.price)}
              </div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "rgba(255,255,255,0.4)", lineHeight: 1.7, marginBottom: 36 }}>
                {product.desc}
              </div>

              {/* Size selector */}
              <div style={{ marginBottom: 36 }}>
                <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: 2, color: "rgba(255,255,255,0.3)", marginBottom: 14 }}>
                  SELECT SIZE
                </div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {SIZES.map((sz) => (
                    <button
                      key={sz}
                      className={`size-btn${size === sz ? " on" : ""}`}
                      onClick={() => setSize(sz)}
                      onMouseEnter={() => setCursorBig(true)}
                      onMouseLeave={() => setCursorBig(false)}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              {/* CTA buttons */}
              <div style={{ display: "flex", gap: 12 }}>
                {product.tag !== "SOLD OUT" ? (
                  <button
                    className="btn-fill"
                    style={{ flex: 1 }}
                    onClick={() => onAddToCart(product, size)}
                    onMouseEnter={() => setCursorBig(true)}
                    onMouseLeave={() => setCursorBig(false)}
                  >
                    ADD TO BAG
                  </button>
                ) : (
                  <div
                    style={{
                      flex: 1,
                      textAlign: "center",
                      fontFamily: "var(--mono)",
                      fontSize: 11,
                      letterSpacing: 2,
                      color: "rgba(255,255,255,0.3)",
                      padding: "14px 0",
                      border: "1px solid rgba(255,255,255,0.08)",
                    }}
                  >
                    SOLD OUT
                  </div>
                )}
                <button
                  className="btn-neon"
                  onClick={onClose}
                  onMouseEnter={() => setCursorBig(true)}
                  onMouseLeave={() => setCursorBig(false)}
                >
                  <span>✕</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
