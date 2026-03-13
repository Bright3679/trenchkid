import { useEffect, useState } from "react";

export default function Navbar({ page, setPage, cart, setCartOpen, menuOpen, setMenuOpen, setCursorBig }) {
  const [glitch, setGlitch] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 200);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  const totalItems = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "rgba(10,10,10,0.95)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div
        style={{
          maxWidth: 1400,
          margin: "0 auto",
          padding: "0 32px",
          height: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Hamburger */}
        <button
          className="nav-item"
          style={{ fontSize: 18, letterSpacing: 0, padding: "6px 8px", color: "rgba(255,255,255,0.7)" }}
          onClick={() => setMenuOpen(!menuOpen)}
          onMouseEnter={() => setCursorBig(true)}
          onMouseLeave={() => setCursorBig(false)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        {/* Logo */}
        <button
          style={{ background: "none", border: "none", cursor: "none" }}
          onClick={() => { setPage("home"); setMenuOpen(false); }}
          onMouseEnter={() => setCursorBig(true)}
          onMouseLeave={() => setCursorBig(false)}
        >
          <span
            style={{
              fontFamily: "var(--display)",
              fontSize: 28,
              letterSpacing: 6,
              color: "#fff",
              animation: glitch ? "glitch1 0.2s" : "none",
            }}
          >
            TRENCHKID
          </span>
        </button>

        {/* Cart icon */}
        <button
          className="nav-item"
          style={{ display: "flex", alignItems: "center", gap: 8, color: "rgba(255,255,255,0.7)", fontSize: 11 }}
          onClick={() => setCartOpen(true)}
          onMouseEnter={() => setCursorBig(true)}
          onMouseLeave={() => setCursorBig(false)}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 01-8 0" />
          </svg>
          {totalItems > 0 && (
            <span
              style={{
                background: "var(--cyan)",
                color: "#0a0a0a",
                borderRadius: "50%",
                width: 18,
                height: 18,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 10,
                fontFamily: "var(--mono)",
                fontWeight: 700,
              }}
            >
              {totalItems}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}
