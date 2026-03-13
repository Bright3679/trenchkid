import { INR } from "../others/constants";

function tagClass(tag) {
  if (tag === "NEW DROP")  return "new";
  if (tag === "LOW STOCK") return "low";
  if (tag === "SOLD OUT")  return "sold";
  return "lim";
}

export default function ProductCard({ product, onClick, setCursorBig, compact = false }) {
  const imgHeight = compact ? 360 : 340;
  const fontSize  = compact ? 100 : 90;

  return (
    <div
      className="prod-card"
      style={{ animation: "fadeUp 0.5s ease both" }}
      onClick={() => onClick(product)}
      onMouseEnter={() => setCursorBig(true)}
      onMouseLeave={() => setCursorBig(false)}
    >
      {/* Image area */}
      <div
        style={{
          height: imgHeight,
          background: `radial-gradient(circle at 50% 60%, ${product.color}08, transparent 70%), #111`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize,
          position: "relative",
        }}
      >
        <div className="scanline" />
        <span className={`tag ${tagClass(product.tag)}`} style={{ position: "absolute", top: 16, left: 16 }}>
          {product.tag}
        </span>
        <span style={{ filter: `drop-shadow(0 0 30px ${product.color}50)` }}>{product.emoji}</span>
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 60, background: "linear-gradient(transparent, #111)" }} />
      </div>

      {/* Info */}
      <div style={{ padding: "20px 24px 28px" }}>
        <div style={{ fontFamily: "var(--mono)", fontSize: 9, letterSpacing: 2, color: "rgba(255,255,255,0.25)", marginBottom: 8 }}>
          TRENCHKID · SS25
        </div>
        <div style={{ fontFamily: "var(--display)", fontSize: compact ? 24 : 22, letterSpacing: 2, marginBottom: 6 }}>
          {product.name}
        </div>
        {!compact && (
          <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "rgba(255,255,255,0.4)", marginBottom: 16, lineHeight: 1.5 }}>
            {product.desc}
          </div>
        )}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: "var(--mono)", fontSize: compact ? 14 : 16, color: product.color }}>
            ₹{INR(product.price)}
          </span>
          <span style={{ fontFamily: "var(--mono)", fontSize: 10, color: "rgba(255,255,255,0.25)" }}>
            {compact ? "QUICK ADD →" : "TAP TO VIEW"}
          </span>
        </div>
      </div>
    </div>
  );
}
