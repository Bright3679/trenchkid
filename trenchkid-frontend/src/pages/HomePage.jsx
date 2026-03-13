import { DROPS, INR } from "../others/constants";
import ProductCard from "../components/ProductCard";

export default function HomePage({ setPage, setSelected, setCursorBig }) {
  return (
    <div>
      {/* ── Hero ─────────────────────────────────────── */}
      <div
        style={{
          minHeight: "92vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          position: "relative",
          overflow: "hidden",
          padding: "60px 32px",
        }}
      >
        <div className="scanline" />

        {/* Grid background */}
        <div
          style={{
            position: "absolute", inset: 0,
            backgroundImage: "linear-gradient(rgba(0,255,255,0.03) 1px,transparent 1px), linear-gradient(90deg,rgba(0,255,255,0.03) 1px,transparent 1px)",
            backgroundSize: "60px 60px",
            zIndex: 0,
          }}
        />

        {/* Corner accents */}
        {[
          { top: 40, left: 40,  borderTop: "1px solid var(--cyan)", borderLeft: "1px solid var(--cyan)" },
          { top: 40, right: 40, borderTop: "1px solid var(--cyan)", borderRight: "1px solid var(--cyan)" },
          { bottom: 40, left: 40,  borderBottom: "1px solid var(--cyan)", borderLeft: "1px solid var(--cyan)" },
          { bottom: 40, right: 40, borderBottom: "1px solid var(--cyan)", borderRight: "1px solid var(--cyan)" },
        ].map((style, i) => (
          <div key={i} style={{ position: "absolute", width: 60, height: 60, opacity: 0.5, ...style }} />
        ))}

        {/* Hero content */}
        <div style={{ textAlign: "center", position: "relative", zIndex: 1, animation: "fadeUp 0.8s ease" }}>
          <div
            style={{
              fontFamily: "var(--mono)", fontSize: 10, letterSpacing: 6,
              color: "var(--cyan)", marginBottom: 24, textTransform: "uppercase",
              animation: "pulse 3s infinite",
            }}
          >
            ● SS25 DROP IS LIVE
          </div>

          <div style={{ fontFamily: "var(--display)", fontSize: "clamp(80px,18vw,220px)", lineHeight: 0.9, letterSpacing: -2, position: "relative" }}>
            <div
              style={{
                color: "rgba(255,255,255,0.06)", position: "absolute", top: 4, left: 4,
                fontSize: "clamp(80px,18vw,220px)", fontFamily: "var(--display)", whiteSpace: "nowrap",
              }}
            >
              TRENCHKID
            </div>
            <span className="glitch-wrap" data-text="TRENCH" style={{ color: "#fff" }}>TRENCH</span>
            <span style={{ color: "var(--cyan)" }}>KID</span>
          </div>

          <div
            style={{
              fontFamily: "var(--mono)", fontSize: 13, color: "rgba(255,255,255,0.4)",
              marginTop: 32, letterSpacing: 2, maxWidth: 400, margin: "32px auto 0",
            }}
          >
            streetwear for those who don't follow the crowd.<br />
            <span style={{ color: "var(--pink)" }}>// they set the frequency.</span>
          </div>

          <div style={{ display: "flex", gap: 16, justifyContent: "center", marginTop: 48 }}>
            <button
              className="btn-fill"
              onClick={() => setPage("shop")}
              onMouseEnter={() => setCursorBig(true)}
              onMouseLeave={() => setCursorBig(false)}
            >
              SHOP NOW
            </button>
            <button
              className="btn-neon"
              onClick={() => setPage("shop")}
              onMouseEnter={() => setCursorBig(true)}
              onMouseLeave={() => setCursorBig(false)}
            >
              <span>VIEW DROP</span>
            </button>
          </div>
        </div>
      </div>

      {/* ── Featured Drops ───────────────────────────── */}
      <div style={{ padding: "80px 40px", maxWidth: 1400, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 48 }}>
          <div>
            <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: 3, color: "var(--cyan)", marginBottom: 10 }}>// 001</div>
            <h2 style={{ fontFamily: "var(--display)", fontSize: 56, letterSpacing: 3, lineHeight: 1 }}>
              LATEST<br /><span style={{ color: "var(--cyan)" }}>DROPS</span>
            </h2>
          </div>
          <button
            className="btn-neon"
            onClick={() => setPage("shop")}
            onMouseEnter={() => setCursorBig(true)}
            onMouseLeave={() => setCursorBig(false)}
          >
            <span>ALL PIECES →</span>
          </button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 2 }}>
          {DROPS.slice(0, 3).map((d) => (
            <ProductCard
              key={d.id}
              product={d}
              compact
              onClick={(p) => setSelected(p)}
              setCursorBig={setCursorBig}
            />
          ))}
        </div>
      </div>

      {/* ── Statement Banner ─────────────────────────── */}
      <div
        style={{
          padding: "80px 0",
          borderTop: "1px solid var(--border)",
          borderBottom: "1px solid var(--border)",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center,rgba(0,255,255,0.04),transparent 70%)" }} />
        <div style={{ fontFamily: "var(--display)", fontSize: "clamp(40px,8vw,100px)", letterSpacing: 4, color: "rgba(255,255,255,0.06)", lineHeight: 1.1 }}>
          WEAR THE STATIC<br />
          <span style={{ color: "var(--cyan)", opacity: 0.7 }}>BREAK THE SIGNAL</span>
        </div>
      </div>

      {/* ── Footer ───────────────────────────────────── */}
      <footer
        style={{
          padding: "60px 40px 40px",
          borderTop: "1px solid var(--border)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          flexWrap: "wrap",
          gap: 32,
        }}
      >
        <div>
          <div style={{ fontFamily: "var(--display)", fontSize: 36, letterSpacing: 6, color: "var(--cyan)", marginBottom: 12 }}>TRENCHKID</div>
          <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "rgba(255,255,255,0.25)", letterSpacing: 2 }}>
            © 2025 TRENCHKID · ALL RIGHTS RESERVED
          </div>
        </div>
        <div style={{ display: "flex", gap: 32 }}>
          {["HOME", "SHOP", "CONTACT"].map((l) => (
            <button
              key={l} className="nav-item"
              onClick={() => setPage(l.toLowerCase())}
              onMouseEnter={() => setCursorBig(true)}
              onMouseLeave={() => setCursorBig(false)}
            >
              {l}
            </button>
          ))}
        </div>
        <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "rgba(255,255,255,0.25)", letterSpacing: 1 }}>
          hello@trenchkid.in · @trenchkid
        </div>
      </footer>
    </div>
  );
}
