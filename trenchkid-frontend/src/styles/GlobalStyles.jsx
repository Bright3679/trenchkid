export default function GlobalStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Syne:wght@400;500;700;800&family=DM+Mono:wght@300;400&display=swap');

      :root {
        --display: 'Bebas Neue', sans-serif;
        --body:    'Syne', sans-serif;
        --mono:    'DM Mono', monospace;
        --cyan:    #0ff;
        --pink:    #f0f;
        --yellow:  #ff0;
        --bg:      #0a0a0a;
        --bg2:     #111;
        --border:  rgba(255,255,255,0.08);
      }

      * { box-sizing: border-box; margin: 0; padding: 0; }
      body { cursor: none; overflow-x: hidden; background: #0a0a0a; }
      ::-webkit-scrollbar { width: 3px; }
      ::-webkit-scrollbar-track { background: #0a0a0a; }
      ::-webkit-scrollbar-thumb { background: var(--cyan); }

      /* ── Cursor ─────────────────────────── */
      .cursor { position: fixed; width: 10px; height: 10px; background: var(--cyan); border-radius: 50%; pointer-events: none; z-index: 9999; transform: translate(-50%,-50%); transition: width .2s, height .2s, background .2s; mix-blend-mode: difference; }
      .cursor.big { width: 40px; height: 40px; background: var(--pink); }

      /* ── Marquee ─────────────────────────── */
      @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
      .marquee-track { display: flex; animation: marquee 18s linear infinite; white-space: nowrap; }
      .marquee-track:hover { animation-play-state: paused; }

      /* ── Glitch ──────────────────────────── */
      @keyframes glitch1 { 0%,95%,100%{clip-path:none;transform:none} 96%{clip-path:inset(20% 0 30% 0);transform:translate(-4px,0)} 98%{clip-path:inset(60% 0 5% 0);transform:translate(4px,0)} }
      @keyframes glitch2 { 0%,95%,100%{clip-path:none;transform:none;color:inherit} 96%{clip-path:inset(40% 0 20% 0);transform:translate(4px,0);color:var(--pink)} 98%{clip-path:inset(5% 0 70% 0);transform:translate(-4px,0);color:var(--cyan)} }
      .glitch-wrap { position: relative; display: inline-block; }
      .glitch-wrap::before, .glitch-wrap::after { content: attr(data-text); position: absolute; inset: 0; }
      .glitch-wrap::before { animation: glitch1 4s infinite; color: var(--cyan); }
      .glitch-wrap::after  { animation: glitch2 4s infinite; color: var(--pink); }

      /* ── Generic animations ──────────────── */
      @keyframes fadeUp    { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
      @keyframes scanline  { 0%{top:-10%} 100%{top:110%} }
      @keyframes pulse     { 0%,100%{opacity:1} 50%{opacity:.4} }
      @keyframes slideLeft { from{transform:translateX(100%);opacity:0} to{transform:translateX(0);opacity:1} }

      /* ── Nav ─────────────────────────────── */
      .nav-item { font-family:var(--body); font-size:11px; font-weight:700; letter-spacing:3px; text-transform:uppercase; color:rgba(255,255,255,.5); background:none; border:none; cursor:none; padding:6px 0; position:relative; transition:color .2s; }
      .nav-item:hover, .nav-item.active { color: var(--cyan); }
      .nav-item.active::after { content:''; position:absolute; bottom:-2px; left:0; right:0; height:1px; background:var(--cyan); }

      /* ── Product card ────────────────────── */
      .prod-card { background:var(--bg2); border:1px solid var(--border); cursor:none; transition:border-color .3s, transform .3s; position:relative; overflow:hidden; }
      .prod-card::before { content:''; position:absolute; inset:0; background:linear-gradient(135deg,rgba(0,255,255,.03),transparent); opacity:0; transition:opacity .3s; }
      .prod-card:hover { border-color:var(--cyan); transform:translateY(-2px); }
      .prod-card:hover::before { opacity:1; }

      /* ── Buttons ─────────────────────────── */
      .btn-neon { background:transparent; color:var(--cyan); border:1px solid var(--cyan); font-family:var(--body); font-weight:700; font-size:11px; letter-spacing:3px; text-transform:uppercase; cursor:none; padding:14px 32px; transition:all .2s; position:relative; overflow:hidden; }
      .btn-neon::before { content:''; position:absolute; inset:0; background:var(--cyan); transform:scaleX(0); transform-origin:left; transition:transform .3s ease; z-index:0; }
      .btn-neon:hover::before { transform:scaleX(1); }
      .btn-neon:hover { color:#0a0a0a; }
      .btn-neon span { position:relative; z-index:1; }

      .btn-fill { background:var(--cyan); color:#0a0a0a; border:none; font-family:var(--body); font-weight:800; font-size:11px; letter-spacing:3px; text-transform:uppercase; cursor:none; padding:14px 32px; transition:all .2s; }
      .btn-fill:hover { background:var(--pink); }

      /* ── Size buttons ────────────────────── */
      .size-btn { width:42px; height:42px; background:transparent; border:1px solid rgba(255,255,255,.15); color:rgba(255,255,255,.5); font-family:var(--mono); font-size:11px; cursor:none; transition:all .2s; }
      .size-btn:hover, .size-btn.on { background:var(--cyan); color:#0a0a0a; border-color:var(--cyan); font-weight:700; }

      /* ── Tag badges ──────────────────────── */
      .tag { font-family:var(--mono); font-size:9px; letter-spacing:2px; padding:4px 10px; }
      .tag.new  { background:var(--cyan);  color:#0a0a0a; }
      .tag.low  { background:var(--yellow); color:#0a0a0a; }
      .tag.sold { background:rgba(255,255,255,.08); color:rgba(255,255,255,.3); }
      .tag.lim  { background:var(--pink);  color:#0a0a0a; }

      /* ── Panels / Overlays ───────────────── */
      .overlay { position:fixed; inset:0; background:rgba(0,0,0,.85); z-index:200; backdrop-filter:blur(8px); }
      .cart-panel { position:fixed; right:0; top:0; height:100vh; width:420px; background:#0d0d0d; border-left:1px solid var(--border); z-index:201; display:flex; flex-direction:column; animation:slideLeft .4s cubic-bezier(.16,1,.3,1); }
      .modal-wrap { position:fixed; inset:0; display:flex; align-items:center; justify-content:center; z-index:250; padding:20px; }
      .modal-box  { background:#0d0d0d; border:1px solid rgba(0,255,255,.2); max-width:900px; width:100%; max-height:92vh; overflow-y:auto; animation:fadeUp .3s ease; }

      /* ── Form inputs ─────────────────────── */
      input { background:transparent; border:none; border-bottom:1px solid rgba(255,255,255,.15); color:#f0f0f0; font-family:var(--mono); font-size:13px; padding:10px 0; outline:none; transition:border-color .2s; width:100%; }
      input:focus { border-bottom-color:var(--cyan); }
      input::placeholder { color:rgba(255,255,255,.2); font-size:12px; }
      label { font-family:var(--mono); font-size:10px; letter-spacing:2px; color:rgba(255,255,255,.3); text-transform:uppercase; display:block; margin-bottom:8px; }

      /* ── Scanline ────────────────────────── */
      .scanline { position:absolute; width:100%; height:80px; background:linear-gradient(to bottom,transparent,rgba(0,255,255,.015),transparent); animation:scanline 6s linear infinite; pointer-events:none; }
    `}</style>
  );
}
