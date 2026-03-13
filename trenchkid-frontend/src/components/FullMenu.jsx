import { DROPS, INR } from "../others/constants";

export default function FullMenu({ page, setPage, setMenuOpen, setSelected, setCursorBig }) {
  const NAV_LINKS = [
    ["HOME",    "home"],
    ["SHOP",    "shop"],
    ["CONTACT", "contact"],
  ];

  return (
    <div className="menu-panel" style={{ position: "fixed", left: 0, top: 0, width: "100vw", height: "100vh", background: "#0a0a0a", zIndex: 300, display: "flex", flexDirection: "column", animation: "fadeUp 0.3s ease" }}>
      <div
        style={{
          maxWidth: 1400,
          margin: "0 auto",
          padding: "80px 60px",
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 80px", alignItems: "start" }}>

          {/* Big nav links */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            {NAV_LINKS.map(([label, pg], i) => (
              <button
                key={pg}
                onClick={() => { setPage(pg); setMenuOpen(false); }}
                onMouseEnter={(e) => { setCursorBig(true);  e.currentTarget.style.color = "var(--cyan)"; }}
                onMouseLeave={(e) => { setCursorBig(false); e.currentTarget.style.color = page === pg ? "var(--cyan)" : "rgba(255,255,255,0.12)"; }}
                style={{
                  fontFamily: "var(--display)",
                  fontSize: "clamp(60px, 10vw, 120px)",
                  letterSpacing: 4,
                  color: page === pg ? "var(--cyan)" : "rgba(255,255,255,0.12)",
                  background: "none",
                  border: "none",
                  cursor: "none",
                  textAlign: "left",
                  lineHeight: 1.1,
                  transition: "color 0.2s",
                  animation: `fadeUp 0.4s ease ${i * 0.05}s both`,
                }}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Latest drop sidebar */}
          <div
            style={{
              borderLeft: "1px solid var(--border)",
              paddingLeft: 60,
              animation: "fadeUp 0.5s ease 0.2s both",
            }}
          >
            <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: 3, color: "rgba(255,255,255,0.3)", marginBottom: 40, textTransform: "uppercase" }}>
              Latest Drop
            </div>

            {DROPS.slice(0, 3).map((d) => (
              <div
                key={d.id}
                style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 0", borderBottom: "1px solid var(--border)", cursor: "none" }}
                onClick={() => { setSelected(d); setMenuOpen(false); setPage("shop"); }}
                onMouseEnter={() => setCursorBig(true)}
                onMouseLeave={() => setCursorBig(false)}
              >
                <span style={{ fontFamily: "var(--body)", fontWeight: 700, fontSize: 13, letterSpacing: 1 }}>{d.name}</span>
                <span style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--cyan)" }}>₹{INR(d.price)}</span>
              </div>
            ))}

            <div style={{ marginTop: 50, fontFamily: "var(--mono)", fontSize: 10, letterSpacing: 2, color: "rgba(255,255,255,0.2)" }}>
              <div>@trenchkid</div>
              <div style={{ marginTop: 8 }}>hello@trenchkid.in</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
