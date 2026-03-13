import { useState, useEffect, useRef } from "react";

const DROPS = [
  { id: 1, name: "VOID TRENCH 001", price: 280, tag: "SOLD OUT", emoji: "🧥", color: "#0ff", desc: "Oversized washed black trench. Heavy canvas. Drop hem." },
  { id: 2, name: "STATIC HOODIE", price: 120, tag: "NEW DROP", emoji: "👕", color: "#f0f", desc: "Garment dyed. Embroidered static logo. Boxy fit." },
  { id: 3, name: "GHOST CARGO", price: 165, tag: "LOW STOCK", emoji: "👖", color: "#ff0", desc: "Ripstop nylon. 8-pocket. Adjustable hem straps." },
  { id: 4, name: "SIGNAL TEE", price: 65, tag: "NEW DROP", emoji: "🩴", color: "#0ff", desc: "100% combed cotton. Oversized. Screen printed." },
  { id: 5, name: "ARCHIVE JACKET", price: 340, tag: "LIMITED", emoji: "🫧", color: "#f0f", desc: "Type-3 denim. Custom hardware. Vintage washed." },
  { id: 6, name: "BLUR BEANIE", price: 48, tag: "NEW DROP", emoji: "🧢", color: "#ff0", desc: "100% merino wool. Embroidered patch. One size." },
];

const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

const MARQUEE_TEXT = "TRENCHKID · SS25 · NEW DROP LIVE · FREE SHIPPING OVER ₹5000 · LIMITED STOCK · TRENCHKID · SS25 · VOID COLLECTION · ";

export default function TrenchKid() {
  const [page, setPage] = useState("home");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [payOpen, setPayOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [size, setSize] = useState("M");
  const [paid, setPaid] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", card: "", expiry: "", cvv: "" });
  const [menuOpen, setMenuOpen] = useState(false);
  const [glitch, setGlitch] = useState(false);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [cursorBig, setCursorBig] = useState(false);
  const heroRef = useRef(null);

  useEffect(() => {
    const move = e => setCursor({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 200);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const addToCart = (item, sz) => {
    setCart(prev => {
      const ex = prev.find(i => i.id === item.id && i.size === sz);
      if (ex) return prev.map(i => i.id === item.id && i.size === sz ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...item, size: sz, qty: 1 }];
    });
    setSelected(null);
    setCartOpen(true);
  };

  const remove = (id, sz) => setCart(p => p.filter(i => !(i.id === id && i.size === sz)));
  const upd = (id, sz, d) => setCart(p => p.map(i => i.id === id && i.size === sz ? { ...i, qty: Math.max(1, i.qty + d) } : i));
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  const handlePay = e => {
    e.preventDefault();
    setPaid(true);
    setCart([]);
    setTimeout(() => { setPaid(false); setPayOpen(false); setCartOpen(false); }, 3500);
  };

  return (
    <div style={{ background: "#0a0a0a", minHeight: "100vh", color: "#f0f0f0", fontFamily: "var(--body)", cursor: "none" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Syne:wght@400;500;700;800&family=DM+Mono:wght@300;400&display=swap');
        :root {
          --display: 'Bebas Neue', sans-serif;
          --body: 'Syne', sans-serif;
          --mono: 'DM Mono', monospace;
          --cyan: #0ff;
          --pink: #f0f;
          --yellow: #ff0;
          --bg: #0a0a0a;
          --bg2: #111;
          --border: rgba(255,255,255,0.08);
        }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 3px; } ::-webkit-scrollbar-track { background: #0a0a0a; } ::-webkit-scrollbar-thumb { background: var(--cyan); }
        body { cursor: none; overflow-x: hidden; }

        .cursor { position: fixed; width: 10px; height: 10px; background: var(--cyan); border-radius: 50%; pointer-events: none; z-index: 9999; transform: translate(-50%, -50%); transition: width 0.2s, height 0.2s, background 0.2s; mix-blend-mode: difference; }
        .cursor.big { width: 40px; height: 40px; background: var(--pink); }

        @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        .marquee-track { display: flex; animation: marquee 18s linear infinite; white-space: nowrap; }
        .marquee-track:hover { animation-play-state: paused; }

        @keyframes glitch1 { 0%,95%,100% { clip-path: none; transform: none; } 96% { clip-path: inset(20% 0 30% 0); transform: translate(-4px, 0); } 98% { clip-path: inset(60% 0 5% 0); transform: translate(4px, 0); } }
        @keyframes glitch2 { 0%,95%,100% { clip-path: none; transform: none; color: inherit; } 96% { clip-path: inset(40% 0 20% 0); transform: translate(4px, 0); color: var(--pink); } 98% { clip-path: inset(5% 0 70% 0); transform: translate(-4px, 0); color: var(--cyan); } }
        .glitch-wrap { position: relative; display: inline-block; }
        .glitch-wrap::before, .glitch-wrap::after { content: attr(data-text); position: absolute; inset: 0; }
        .glitch-wrap::before { animation: glitch1 4s infinite; color: var(--cyan); }
        .glitch-wrap::after { animation: glitch2 4s infinite; color: var(--pink); }

        @keyframes fadeUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes scanline { 0% { top: -10%; } 100% { top: 110%; } }
        @keyframes flicker { 0%,100% { opacity: 1; } 92% { opacity: 1; } 93% { opacity: 0.6; } 94% { opacity: 1; } 97% { opacity: 0.8; } }
        @keyframes rotate { from { transform: rotate(0); } to { transform: rotate(360deg); } }
        @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.4; } }
        @keyframes slideRight { from { transform: translateX(-100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
        @keyframes slideLeft { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
        @keyframes blink { 0%,100% { opacity: 1; } 50% { opacity: 0; } }

        .nav-item { font-family: var(--body); font-size: 11px; font-weight: 700; letter-spacing: 3px; text-transform: uppercase; color: rgba(255,255,255,0.5); background: none; border: none; cursor: none; padding: 6px 0; position: relative; transition: color 0.2s; }
        .nav-item:hover, .nav-item.active { color: var(--cyan); }
        .nav-item.active::after { content: ''; position: absolute; bottom: -2px; left: 0; right: 0; height: 1px; background: var(--cyan); }

        .prod-card { background: var(--bg2); border: 1px solid var(--border); cursor: none; transition: border-color 0.3s, transform 0.3s; position: relative; overflow: hidden; }
        .prod-card::before { content: ''; position: absolute; inset: 0; background: linear-gradient(135deg, rgba(0,255,255,0.03), transparent); opacity: 0; transition: opacity 0.3s; }
        .prod-card:hover { border-color: var(--cyan); transform: translateY(-2px); }
        .prod-card:hover::before { opacity: 1; }

        .btn-neon { background: transparent; color: var(--cyan); border: 1px solid var(--cyan); font-family: var(--body); font-weight: 700; font-size: 11px; letter-spacing: 3px; text-transform: uppercase; cursor: none; padding: 14px 32px; transition: all 0.2s; position: relative; overflow: hidden; }
        .btn-neon::before { content: ''; position: absolute; inset: 0; background: var(--cyan); transform: scaleX(0); transform-origin: left; transition: transform 0.3s ease; z-index: 0; }
        .btn-neon:hover::before { transform: scaleX(1); }
        .btn-neon:hover { color: #0a0a0a; }
        .btn-neon span { position: relative; z-index: 1; }

        .btn-fill { background: var(--cyan); color: #0a0a0a; border: none; font-family: var(--body); font-weight: 800; font-size: 11px; letter-spacing: 3px; text-transform: uppercase; cursor: none; padding: 14px 32px; transition: all 0.2s; }
        .btn-fill:hover { background: var(--pink); }

        .size-btn { width: 42px; height: 42px; background: transparent; border: 1px solid rgba(255,255,255,0.15); color: rgba(255,255,255,0.5); font-family: var(--mono); font-size: 11px; cursor: none; transition: all 0.2s; }
        .size-btn:hover, .size-btn.on { background: var(--cyan); color: #0a0a0a; border-color: var(--cyan); font-weight: 700; }

        .overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.85); z-index: 200; backdrop-filter: blur(8px); }
        .cart-panel { position: fixed; right: 0; top: 0; height: 100vh; width: 420px; background: #0d0d0d; border-left: 1px solid var(--border); z-index: 201; display: flex; flex-direction: column; animation: slideLeft 0.4s cubic-bezier(0.16,1,0.3,1); }
        .menu-panel { position: fixed; left: 0; top: 0; width: 100vw; height: 100vh; background: #0a0a0a; z-index: 300; display: flex; flex-direction: column; animation: fadeUp 0.3s ease; }
        .modal-wrap { position: fixed; inset: 0; display: flex; align-items: center; justify-content: center; z-index: 250; padding: 20px; }
        .modal-box { background: #0d0d0d; border: 1px solid rgba(0,255,255,0.2); max-width: 900px; width: 100%; max-height: 92vh; overflow-y: auto; animation: fadeUp 0.3s ease; }

        input { background: transparent; border: none; border-bottom: 1px solid rgba(255,255,255,0.15); color: #f0f0f0; font-family: var(--mono); font-size: 13px; padding: 10px 0; outline: none; transition: border-color 0.2s; width: 100%; }
        input:focus { border-bottom-color: var(--cyan); }
        input::placeholder { color: rgba(255,255,255,0.2); font-size: 12px; }
        label { font-family: var(--mono); font-size: 10px; letter-spacing: 2px; color: rgba(255,255,255,0.3); text-transform: uppercase; display: block; margin-bottom: 8px; }

        .tag { font-family: var(--mono); font-size: 9px; letter-spacing: 2px; padding: 4px 10px; font-weight: 400; }
        .tag.new { background: var(--cyan); color: #0a0a0a; }
        .tag.low { background: var(--yellow); color: #0a0a0a; }
        .tag.sold { background: rgba(255,255,255,0.08); color: rgba(255,255,255,0.3); }
        .tag.lim { background: var(--pink); color: #0a0a0a; }

        .scanline { position: absolute; width: 100%; height: 80px; background: linear-gradient(to bottom, transparent, rgba(0,255,255,0.015), transparent); animation: scanline 6s linear infinite; pointer-events: none; }

        .hero-char { display: inline-block; animation: fadeUp 0.6s ease both; }
      `}</style>

      {/* Custom Cursor */}
      <div className={`cursor${cursorBig ? " big" : ""}`} style={{ left: cursor.x, top: cursor.y }} />

      {/* Top Marquee */}
      <div style={{ background: "var(--cyan)", overflow: "hidden", height: 32, display: "flex", alignItems: "center" }}>
        <div className="marquee-track">
          {[...Array(3)].map((_, i) => (
            <span key={i} style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: 3, color: "#0a0a0a", fontWeight: 400, whiteSpace: "nowrap" }}>
              {MARQUEE_TEXT}
            </span>
          ))}
        </div>
      </div>

      {/* NAV */}
      <nav style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(10,10,10,0.95)", backdropFilter: "blur(20px)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 32px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <button className="nav-item" onClick={() => { setMenuOpen(!menuOpen); }} style={{ fontSize: 18, letterSpacing: 0, padding: "6px 8px", color: "rgba(255,255,255,0.7)" }}
            onMouseEnter={() => setCursorBig(true)} onMouseLeave={() => setCursorBig(false)}>
            {menuOpen ? "✕" : "☰"}
          </button>
          <button onClick={() => { setPage("home"); setMenuOpen(false); }} style={{ background: "none", border: "none", cursor: "none" }}
            onMouseEnter={() => setCursorBig(true)} onMouseLeave={() => setCursorBig(false)}>
            <span style={{ fontFamily: "var(--display)", fontSize: 28, letterSpacing: 6, color: "#fff", animation: glitch ? "glitch1 0.2s" : "none" }}>TRENCHKID</span>
          </button>
          <button className="nav-item" onClick={() => setCartOpen(true)} style={{ display: "flex", alignItems: "center", gap: 8, color: "rgba(255,255,255,0.7)", fontSize: 11 }}
            onMouseEnter={() => setCursorBig(true)} onMouseLeave={() => setCursorBig(false)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
            {cart.length > 0 && <span style={{ background: "var(--cyan)", color: "#0a0a0a", borderRadius: "50%", width: 18, height: 18, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontFamily: "var(--mono)", fontWeight: 700 }}>{cart.reduce((s, i) => s + i.qty, 0)}</span>}
          </button>
        </div>
      </nav>

      {/* FULL MENU */}
      {menuOpen && (
        <div className="menu-panel">
          <div style={{ maxWidth: 1400, margin: "0 auto", padding: "80px 60px", flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 80px", alignItems: "start" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                {[["HOME", "home"], ["SHOP", "shop"], ["CONTACT", "contact"]].map(([label, pg], i) => (
                  <button key={pg} onClick={() => { setPage(pg); setMenuOpen(false); }}
                    onMouseEnter={() => setCursorBig(true)} onMouseLeave={() => setCursorBig(false)}
                    style={{ fontFamily: "var(--display)", fontSize: "clamp(60px, 10vw, 120px)", letterSpacing: 4, color: page === pg ? "var(--cyan)" : "rgba(255,255,255,0.12)", background: "none", border: "none", cursor: "none", textAlign: "left", lineHeight: 1.1, transition: "color 0.2s", display: "block", animationDelay: `${i * 0.05}s`, animation: "fadeUp 0.4s ease both" }}
                    onMouseOver={e => e.currentTarget.style.color = "var(--cyan)"}
                    onMouseOut={e => e.currentTarget.style.color = page === pg ? "var(--cyan)" : "rgba(255,255,255,0.12)"}
                  >{label}</button>
                ))}
              </div>
              <div style={{ borderLeft: "1px solid var(--border)", paddingLeft: 60, animation: "fadeUp 0.5s ease 0.2s both" }}>
                <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: 3, color: "rgba(255,255,255,0.3)", marginBottom: 40, textTransform: "uppercase" }}>Latest Drop</div>
                {DROPS.slice(0, 3).map(d => (
                  <div key={d.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 0", borderBottom: "1px solid var(--border)" }}
                    onClick={() => { setSelected(d); setMenuOpen(false); setPage("shop"); }}
                    onMouseEnter={() => setCursorBig(true)} onMouseLeave={() => setCursorBig(false)}>
                    <span style={{ fontFamily: "var(--body)", fontWeight: 700, fontSize: 13, letterSpacing: 1 }}>{d.name}</span>
                    <span style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--cyan)" }}>₹{(d.price * 83).toLocaleString()}</span>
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
      )}

      {/* HOME */}
      {page === "home" && !menuOpen && (
        <div>
          {/* Hero */}
          <div ref={heroRef} style={{ minHeight: "92vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", position: "relative", overflow: "hidden", padding: "60px 32px" }}>
            <div className="scanline" />
            {/* grid bg */}
            <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(0,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,255,0.03) 1px, transparent 1px)", backgroundSize: "60px 60px", zIndex: 0 }} />
            {/* corner accents */}
            <div style={{ position: "absolute", top: 40, left: 40, width: 60, height: 60, borderTop: "1px solid var(--cyan)", borderLeft: "1px solid var(--cyan)", opacity: 0.5 }} />
            <div style={{ position: "absolute", top: 40, right: 40, width: 60, height: 60, borderTop: "1px solid var(--cyan)", borderRight: "1px solid var(--cyan)", opacity: 0.5 }} />
            <div style={{ position: "absolute", bottom: 40, left: 40, width: 60, height: 60, borderBottom: "1px solid var(--cyan)", borderLeft: "1px solid var(--cyan)", opacity: 0.5 }} />
            <div style={{ position: "absolute", bottom: 40, right: 40, width: 60, height: 60, borderBottom: "1px solid var(--cyan)", borderRight: "1px solid var(--cyan)", opacity: 0.5 }} />

            <div style={{ textAlign: "center", position: "relative", zIndex: 1, animation: "fadeUp 0.8s ease" }}>
              <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: 6, color: "var(--cyan)", marginBottom: 24, textTransform: "uppercase", animation: "pulse 3s infinite" }}>
                ● SS25 DROP IS LIVE
              </div>
              <div style={{ fontFamily: "var(--display)", fontSize: "clamp(80px, 18vw, 220px)", lineHeight: 0.9, letterSpacing: -2, position: "relative" }}>
                <div style={{ color: "rgba(255,255,255,0.06)", position: "absolute", top: 4, left: 4, fontSize: "clamp(80px, 18vw, 220px)", fontFamily: "var(--display)", whiteSpace: "nowrap" }}>TRENCHKID</div>
                <span className="glitch-wrap" data-text="TRENCH" style={{ color: "#fff" }}>TRENCH</span>
                <span style={{ color: "var(--cyan)" }}>KID</span>
              </div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: "rgba(255,255,255,0.4)", marginTop: 32, letterSpacing: 2, maxWidth: 400, margin: "32px auto 0" }}>
                streetwear for those who don't follow the crowd.<br />
                <span style={{ color: "var(--pink)" }}>// they set the frequency.</span>
              </div>
              <div style={{ display: "flex", gap: 16, justifyContent: "center", marginTop: 48 }}>
                <button className="btn-fill" onClick={() => setPage("shop")}
                  onMouseEnter={() => setCursorBig(true)} onMouseLeave={() => setCursorBig(false)}>
                  SHOP NOW
                </button>
                <button className="btn-neon" onClick={() => setPage("shop")}
                  onMouseEnter={() => setCursorBig(true)} onMouseLeave={() => setCursorBig(false)}>
                  <span>VIEW DROP</span>
                </button>
              </div>
            </div>
          </div>

          {/* Featured */}
          <div style={{ padding: "80px 40px", maxWidth: 1400, margin: "0 auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 48 }}>
              <div>
                <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: 3, color: "var(--cyan)", marginBottom: 10 }}>// 001</div>
                <h2 style={{ fontFamily: "var(--display)", fontSize: 56, letterSpacing: 3, lineHeight: 1 }}>LATEST<br /><span style={{ color: "var(--cyan)" }}>DROPS</span></h2>
              </div>
              <button className="btn-neon" onClick={() => setPage("shop")}
                onMouseEnter={() => setCursorBig(true)} onMouseLeave={() => setCursorBig(false)}>
                <span>ALL PIECES →</span>
              </button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 2 }}>
              {DROPS.slice(0, 3).map((d, i) => (
                <div key={d.id} className="prod-card" style={{ animationDelay: `${i * 0.1}s` }}
                  onClick={() => { setSelected(d); setSize("M"); }}
                  onMouseEnter={() => setCursorBig(true)} onMouseLeave={() => setCursorBig(false)}>
                  <div style={{ height: 360, background: `radial-gradient(circle at 50% 60%, ${d.color}08, transparent 70%), #111`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 100, position: "relative", flexDirection: "column", gap: 0 }}>
                    <div className="scanline" />
                    <span style={{ position: "absolute", top: 16, left: 16 }}>
                      <span className={`tag ${d.tag === "NEW DROP" ? "new" : d.tag === "LOW STOCK" ? "low" : d.tag === "SOLD OUT" ? "sold" : "lim"}`}>{d.tag}</span>
                    </span>
                    <span style={{ filter: "drop-shadow(0 0 30px " + d.color + "50)" }}>{d.emoji}</span>
                    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 60, background: "linear-gradient(transparent, #111)" }} />
                  </div>
                  <div style={{ padding: "20px 24px 28px" }}>
                    <div style={{ fontFamily: "var(--mono)", fontSize: 9, letterSpacing: 2, color: "rgba(255,255,255,0.3)", marginBottom: 8 }}>TRENCHKID · SS25</div>
                    <div style={{ fontFamily: "var(--display)", fontSize: 24, letterSpacing: 2, marginBottom: 6 }}>{d.name}</div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontFamily: "var(--mono)", fontSize: 14, color: d.color }}>₹{(d.price * 83).toLocaleString()}</span>
                      <span style={{ fontFamily: "var(--mono)", fontSize: 10, color: "rgba(255,255,255,0.3)", letterSpacing: 1 }}>QUICK ADD →</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Statement Banner */}
          <div style={{ padding: "80px 0", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", textAlign: "center", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, rgba(0,255,255,0.04), transparent 70%)" }} />
            <div style={{ fontFamily: "var(--display)", fontSize: "clamp(40px, 8vw, 100px)", letterSpacing: 4, color: "rgba(255,255,255,0.06)", lineHeight: 1.1 }}>
              WEAR THE STATIC<br />
              <span style={{ color: "var(--cyan)", opacity: 0.7 }}>BREAK THE SIGNAL</span>
            </div>
          </div>

          {/* Footer */}
          <footer style={{ padding: "60px 40px 40px", borderTop: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 32 }}>
            <div>
              <div style={{ fontFamily: "var(--display)", fontSize: 36, letterSpacing: 6, color: "var(--cyan)", marginBottom: 12 }}>TRENCHKID</div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "rgba(255,255,255,0.25)", letterSpacing: 2 }}>© 2025 TRENCHKID · ALL RIGHTS RESERVED</div>
            </div>
            <div style={{ display: "flex", gap: 32 }}>
              {["HOME", "SHOP", "CONTACT"].map(l => (
                <button key={l} className="nav-item" onClick={() => setPage(l.toLowerCase())}
                  onMouseEnter={() => setCursorBig(true)} onMouseLeave={() => setCursorBig(false)}>{l}</button>
              ))}
            </div>
            <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "rgba(255,255,255,0.25)", letterSpacing: 1 }}>
              hello@trenchkid.in · @trenchkid
            </div>
          </footer>
        </div>
      )}

      {/* SHOP */}
      {page === "shop" && !menuOpen && (
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "60px 40px" }}>
          <div style={{ marginBottom: 60, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
            <div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: 3, color: "var(--cyan)", marginBottom: 12 }}>SS25 COLLECTION</div>
              <h1 style={{ fontFamily: "var(--display)", fontSize: 72, letterSpacing: 4, lineHeight: 1 }}>SHOP<br /><span style={{ color: "var(--cyan)" }}>ALL</span></h1>
            </div>
            <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "rgba(255,255,255,0.3)", letterSpacing: 1 }}>
              {DROPS.length} PIECES
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 2 }}>
            {DROPS.map((d, i) => (
              <div key={d.id} className="prod-card" style={{ animation: `fadeUp 0.5s ease ${i * 0.06}s both` }}
                onClick={() => { setSelected(d); setSize("M"); }}
                onMouseEnter={() => setCursorBig(true)} onMouseLeave={() => setCursorBig(false)}>
                <div style={{ height: 340, background: `radial-gradient(circle at 50% 60%, ${d.color}08, transparent 70%), #111`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 90, position: "relative" }}>
                  <div className="scanline" />
                  <span className={`tag ${d.tag === "NEW DROP" ? "new" : d.tag === "LOW STOCK" ? "low" : d.tag === "SOLD OUT" ? "sold" : "lim"}`} style={{ position: "absolute", top: 16, left: 16 }}>{d.tag}</span>
                  <span style={{ filter: `drop-shadow(0 0 20px ${d.color}60)` }}>{d.emoji}</span>
                </div>
                <div style={{ padding: "20px 24px 28px" }}>
                  <div style={{ fontFamily: "var(--mono)", fontSize: 9, letterSpacing: 2, color: "rgba(255,255,255,0.25)", marginBottom: 8 }}>SS25</div>
                  <div style={{ fontFamily: "var(--display)", fontSize: 22, letterSpacing: 2, marginBottom: 8 }}>{d.name}</div>
                  <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "rgba(255,255,255,0.4)", marginBottom: 16, lineHeight: 1.5 }}>{d.desc}</div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontFamily: "var(--mono)", fontSize: 16, color: d.color, fontWeight: 400 }}>₹{(d.price * 83).toLocaleString()}</span>
                    <span style={{ fontFamily: "var(--mono)", fontSize: 10, color: "rgba(255,255,255,0.25)" }}>TAP TO VIEW</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CONTACT */}
      {page === "contact" && !menuOpen && (
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 40px", minHeight: "90vh", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 120, alignItems: "center" }}>
            <div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: 3, color: "var(--cyan)", marginBottom: 20 }}>// REACH OUT</div>
              <h1 style={{ fontFamily: "var(--display)", fontSize: 80, letterSpacing: 4, lineHeight: 0.95, marginBottom: 40 }}>LET'S<br /><span style={{ color: "var(--cyan)" }}>TALK</span></h1>
              <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
                {[{ l: "Email", v: "hello@trenchkid.in" }, { l: "Instagram", v: "@trenchkid" }, { l: "Based in", v: "Mumbai, India" }].map(item => (
                  <div key={item.l}>
                    <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: 2, color: "rgba(255,255,255,0.3)", marginBottom: 6 }}>{item.l.toUpperCase()}</div>
                    <div style={{ fontFamily: "var(--body)", fontWeight: 700, fontSize: 16, color: "var(--cyan)", letterSpacing: 1 }}>{item.v}</div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 60, borderTop: "1px solid var(--border)", paddingTop: 40 }}>
                <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: 2, color: "rgba(255,255,255,0.2)", lineHeight: 2 }}>
                  RESPONSE TIME: &lt;24H<br />
                  WHOLESALE INQUIRIES WELCOME<br />
                  COLLABS: DM ONLY
                </div>
              </div>
            </div>
            <form onSubmit={e => { e.preventDefault(); alert("Message received. We'll get back to you."); }}
              style={{ display: "flex", flexDirection: "column", gap: 36, background: "var(--bg2)", border: "1px solid var(--border)", padding: 48 }}>
              {[["NAME", "name", "text", "Your name"], ["EMAIL", "email", "email", "your@email.com"], ["MESSAGE", "message", "text", "What's up..."]].map(([lb, k, t, ph]) => (
                <div key={k}>
                  <label>{lb}</label>
                  <input type={t} placeholder={ph} required />
                </div>
              ))}
              <button type="submit" className="btn-fill" style={{ marginTop: 8 }}
                onMouseEnter={() => setCursorBig(true)} onMouseLeave={() => setCursorBig(false)}>
                SEND IT →
              </button>
            </form>
          </div>
        </div>
      )}

      {/* PRODUCT MODAL */}
      {selected && (
        <>
          <div className="overlay" onClick={() => setSelected(null)} />
          <div className="modal-wrap">
            <div className="modal-box">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
                <div style={{ background: `radial-gradient(circle at 50% 50%, ${selected.color}12, #0d0d0d)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 130, minHeight: 500, position: "relative" }}>
                  <div className="scanline" />
                  <span style={{ filter: `drop-shadow(0 0 40px ${selected.color}80)` }}>{selected.emoji}</span>
                  <div style={{ position: "absolute", bottom: 20, left: 20 }}>
                    <span className={`tag ${selected.tag === "NEW DROP" ? "new" : selected.tag === "LOW STOCK" ? "low" : selected.tag === "SOLD OUT" ? "sold" : "lim"}`}>{selected.tag}</span>
                  </div>
                </div>
                <div style={{ padding: "52px 48px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                  <div style={{ fontFamily: "var(--mono)", fontSize: 9, letterSpacing: 3, color: "rgba(255,255,255,0.25)", marginBottom: 12 }}>TRENCHKID · SS25</div>
                  <h2 style={{ fontFamily: "var(--display)", fontSize: 40, letterSpacing: 3, marginBottom: 12, lineHeight: 1.1 }}>{selected.name}</h2>
                  <div style={{ fontFamily: "var(--mono)", fontSize: 22, color: selected.color, marginBottom: 20 }}>₹{(selected.price * 83).toLocaleString()}</div>
                  <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "rgba(255,255,255,0.4)", lineHeight: 1.7, marginBottom: 36 }}>{selected.desc}</div>
                  <div style={{ marginBottom: 36 }}>
                    <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: 2, color: "rgba(255,255,255,0.3)", marginBottom: 14 }}>SELECT SIZE</div>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      {SIZES.map(sz => (
                        <button key={sz} className={`size-btn${size === sz ? " on" : ""}`} onClick={() => setSize(sz)}
                          onMouseEnter={() => setCursorBig(true)} onMouseLeave={() => setCursorBig(false)}>{sz}</button>
                      ))}
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 12 }}>
                    {selected.tag !== "SOLD OUT" ? (
                      <button className="btn-fill" style={{ flex: 1 }} onClick={() => addToCart(selected, size)}
                        onMouseEnter={() => setCursorBig(true)} onMouseLeave={() => setCursorBig(false)}>
                        ADD TO BAG
                      </button>
                    ) : (
                      <div style={{ flex: 1, textAlign: "center", fontFamily: "var(--mono)", fontSize: 11, letterSpacing: 2, color: "rgba(255,255,255,0.3)", padding: "14px 0", border: "1px solid rgba(255,255,255,0.08)" }}>SOLD OUT</div>
                    )}
                    <button className="btn-neon" onClick={() => setSelected(null)}
                      onMouseEnter={() => setCursorBig(true)} onMouseLeave={() => setCursorBig(false)}>
                      <span>✕</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* CART */}
      {cartOpen && (
        <>
          <div className="overlay" onClick={() => setCartOpen(false)} />
          <div className="cart-panel">
            <div style={{ padding: "28px 28px 20px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontFamily: "var(--mono)", fontSize: 9, letterSpacing: 3, color: "var(--cyan)", marginBottom: 4 }}>YOUR BAG</div>
                <div style={{ fontFamily: "var(--display)", fontSize: 28, letterSpacing: 3 }}>{cart.reduce((s, i) => s + i.qty, 0)} ITEMS</div>
              </div>
              <button onClick={() => setCartOpen(false)}
                onMouseEnter={() => setCursorBig(true)} onMouseLeave={() => setCursorBig(false)}
                style={{ background: "none", border: "none", cursor: "none", color: "rgba(255,255,255,0.4)", fontSize: 20 }}>✕</button>
            </div>
            <div style={{ flex: 1, overflowY: "auto", padding: "20px 28px" }}>
              {cart.length === 0 ? (
                <div style={{ textAlign: "center", padding: "80px 0" }}>
                  <div style={{ fontSize: 48, marginBottom: 20, filter: "grayscale(1) opacity(0.3)" }}>🛍</div>
                  <div style={{ fontFamily: "var(--mono)", fontSize: 11, letterSpacing: 2, color: "rgba(255,255,255,0.2)" }}>BAG IS EMPTY</div>
                </div>
              ) : cart.map(item => (
                <div key={`${item.id}-${item.size}`} style={{ display: "flex", gap: 16, paddingBottom: 24, marginBottom: 24, borderBottom: "1px solid var(--border)" }}>
                  <div style={{ width: 80, height: 80, background: `radial-gradient(circle, ${item.color}15, #111)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, flexShrink: 0, border: "1px solid var(--border)" }}>{item.emoji}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: "var(--display)", fontSize: 16, letterSpacing: 1, marginBottom: 4 }}>{item.name}</div>
                    <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "rgba(255,255,255,0.3)", letterSpacing: 1, marginBottom: 14 }}>SIZE {item.size} · ₹{(item.price * 83).toLocaleString()}</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <button onClick={() => upd(item.id, item.size, -1)} style={{ width: 28, height: 28, border: "1px solid rgba(255,255,255,0.15)", background: "none", cursor: "none", color: "#fff", fontSize: 16 }}>−</button>
                      <span style={{ fontFamily: "var(--mono)", fontSize: 13 }}>{item.qty}</span>
                      <button onClick={() => upd(item.id, item.size, 1)} style={{ width: 28, height: 28, border: "1px solid rgba(255,255,255,0.15)", background: "none", cursor: "none", color: "#fff", fontSize: 16 }}>+</button>
                      <button onClick={() => remove(item.id, item.size)} style={{ marginLeft: "auto", background: "none", border: "none", cursor: "none", fontFamily: "var(--mono)", fontSize: 10, color: "rgba(255,255,255,0.2)", letterSpacing: 1 }}>REMOVE</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {cart.length > 0 && (
              <div style={{ padding: "20px 28px 32px", borderTop: "1px solid var(--border)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                  <span style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: 2, color: "rgba(255,255,255,0.4)" }}>TOTAL</span>
                  <span style={{ fontFamily: "var(--display)", fontSize: 28, color: "var(--cyan)" }}>₹{(total * 83).toLocaleString()}</span>
                </div>
                <button className="btn-fill" style={{ width: "100%", padding: "18px" }} onClick={() => { setCartOpen(false); setPayOpen(true); }}
                  onMouseEnter={() => setCursorBig(true)} onMouseLeave={() => setCursorBig(false)}>
                  CHECKOUT →
                </button>
              </div>
            )}
          </div>
        </>
      )}

      {/* PAYMENT */}
      {payOpen && (
        <>
          <div className="overlay" onClick={() => !paid && setPayOpen(false)} />
          <div className="modal-wrap">
            <div className="modal-box" style={{ maxWidth: 540, padding: "56px 52px" }}>
              {paid ? (
                <div style={{ textAlign: "center", padding: "20px 0" }}>
                  <div style={{ fontSize: 60, marginBottom: 20, animation: "pulse 1s infinite" }}>✓</div>
                  <div style={{ fontFamily: "var(--display)", fontSize: 44, color: "var(--cyan)", letterSpacing: 4, marginBottom: 12 }}>ORDER PLACED</div>
                  <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "rgba(255,255,255,0.4)", letterSpacing: 2, lineHeight: 2 }}>
                    CONFIRMATION SENT TO YOUR EMAIL<br />STAY TUNED FOR DISPATCH UPDATE
                  </div>
                </div>
              ) : (
                <>
                  <div style={{ marginBottom: 44 }}>
                    <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: 3, color: "var(--cyan)", marginBottom: 12 }}>// PAYMENT</div>
                    <div style={{ fontFamily: "var(--display)", fontSize: 44, letterSpacing: 4, marginBottom: 8 }}>CHECKOUT</div>
                    <div style={{ fontFamily: "var(--mono)", fontSize: 12, color: "rgba(255,255,255,0.3)", letterSpacing: 1 }}>TOTAL: ₹{(total * 83).toLocaleString()}</div>
                  </div>
                  <form onSubmit={handlePay} style={{ display: "flex", flexDirection: "column", gap: 30 }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
                      {[["FULL NAME", "name", "text", "John Doe"], ["EMAIL", "email", "email", "you@email.com"]].map(([lb, k, t, ph]) => (
                        <div key={k}>
                          <label>{lb}</label>
                          <input type={t} placeholder={ph} required value={form[k]} onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))} />
                        </div>
                      ))}
                    </div>
                    <div style={{ borderTop: "1px solid var(--border)", paddingTop: 30 }}>
                      <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: 2, color: "rgba(255,255,255,0.3)", marginBottom: 24 }}>CARD DETAILS</div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                        <div>
                          <label>CARD NUMBER</label>
                          <input type="text" placeholder="0000 0000 0000 0000" maxLength={19} required value={form.card}
                            onChange={e => setForm(f => ({ ...f, card: e.target.value.replace(/\D/g, "").replace(/(\d{4})/g, "$1 ").trim() }))} />
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
                          <div><label>EXPIRY</label><input type="text" placeholder="MM / YY" maxLength={7} required value={form.expiry} onChange={e => setForm(f => ({ ...f, expiry: e.target.value }))} /></div>
                          <div><label>CVV</label><input type="text" placeholder="•••" maxLength={4} required value={form.cvv} onChange={e => setForm(f => ({ ...f, cvv: e.target.value }))} /></div>
                        </div>
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
                      <button type="button" className="btn-neon" style={{ flex: 1 }} onClick={() => setPayOpen(false)}
                        onMouseEnter={() => setCursorBig(true)} onMouseLeave={() => setCursorBig(false)}><span>← BACK</span></button>
                      <button type="submit" className="btn-fill" style={{ flex: 2, padding: "16px" }}
                        onMouseEnter={() => setCursorBig(true)} onMouseLeave={() => setCursorBig(false)}>
                        PAY ₹{(total * 83).toLocaleString()} →
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
