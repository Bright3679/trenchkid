import { DROPS } from "../others/constants";
import ProductCard from "../components/ProductCard";

export default function ShopPage({ setSelected, setCursorBig }) {
  return (
    <div style={{ maxWidth: 1400, margin: "0 auto", padding: "60px 40px" }}>
      {/* Header */}
      <div style={{ marginBottom: 60, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: 3, color: "var(--cyan)", marginBottom: 12 }}>
            SS25 COLLECTION
          </div>
          <h1 style={{ fontFamily: "var(--display)", fontSize: 72, letterSpacing: 4, lineHeight: 1 }}>
            SHOP<br /><span style={{ color: "var(--cyan)" }}>ALL</span>
          </h1>
        </div>
        <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "rgba(255,255,255,0.3)", letterSpacing: 1 }}>
          {DROPS.length} PIECES
        </div>
      </div>

      {/* Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 2 }}>
        {DROPS.map((d) => (
          <ProductCard
            key={d.id}
            product={d}
            onClick={(p) => setSelected(p)}
            setCursorBig={setCursorBig}
          />
        ))}
      </div>
    </div>
  );
}
