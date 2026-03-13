export default function ContactPage({ setCursorBig }) {
  const INFO = [
    { l: "Email",    v: "hello@trenchkid.in" },
    { l: "Instagram", v: "@trenchkid" },
    { l: "Based in", v: "Mumbai, India" },
  ];

  return (
    <div
      style={{
        maxWidth: 1200,
        margin: "0 auto",
        padding: "80px 40px",
        minHeight: "90vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 120, alignItems: "center" }}>

        {/* Left */}
        <div>
          <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: 3, color: "var(--cyan)", marginBottom: 20 }}>// REACH OUT</div>
          <h1 style={{ fontFamily: "var(--display)", fontSize: 80, letterSpacing: 4, lineHeight: 0.95, marginBottom: 40 }}>
            LET'S<br /><span style={{ color: "var(--cyan)" }}>TALK</span>
          </h1>

          <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
            {INFO.map((item) => (
              <div key={item.l}>
                <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: 2, color: "rgba(255,255,255,0.3)", marginBottom: 6 }}>
                  {item.l.toUpperCase()}
                </div>
                <div style={{ fontFamily: "var(--body)", fontWeight: 700, fontSize: 16, color: "var(--cyan)", letterSpacing: 1 }}>
                  {item.v}
                </div>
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

        {/* Right*/}
        <form
          onSubmit={(e) => { e.preventDefault(); alert("Message received. We'll get back to you."); }}
          style={{
            display: "flex", flexDirection: "column", gap: 36,
            background: "var(--bg2)",
            border: "1px solid var(--border)",
            padding: 48,
          }}
        >
          {[
            ["NAME",    "name",    "text",  "Your name"],
            ["EMAIL",   "email",   "email", "your@email.com"],
            ["MESSAGE", "message", "text",  "What's up..."],
          ].map(([lb, k, t, ph]) => (
            <div key={k}>
              <label>{lb}</label>
              <input type={t} placeholder={ph} required />
            </div>
          ))}

          <button
            type="submit"
            className="btn-fill"
            style={{ marginTop: 8 }}
            onMouseEnter={() => setCursorBig(true)}
            onMouseLeave={() => setCursorBig(false)}
          >
            SEND IT →
          </button>
        </form>
      </div>
    </div>
  );
}
