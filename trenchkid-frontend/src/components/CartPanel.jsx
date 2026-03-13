import { INR } from "../others/constants";

export default function CartPanel({ cart, onClose, onUpdateQty, onRemove, onCheckout, setCursorBig }) {
  const total     = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const itemCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <>
      <div className="overlay" onClick={onClose} />
      <div className="cart-panel">

        {/* Header */}
        <div style={{ padding: "28px 28px 20px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: "var(--mono)", fontSize: 9, letterSpacing: 3, color: "var(--cyan)", marginBottom: 4 }}>YOUR BAG</div>
            <div style={{ fontFamily: "var(--display)", fontSize: 28, letterSpacing: 3 }}>{itemCount} ITEMS</div>
          </div>
          <button
            style={{ background: "none", border: "none", cursor: "none", color: "rgba(255,255,255,0.4)", fontSize: 20 }}
            onClick={onClose}
            onMouseEnter={() => setCursorBig(true)}
            onMouseLeave={() => setCursorBig(false)}
          >
            ✕
          </button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: "auto", padding: "20px 28px" }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", padding: "80px 0" }}>
              <div style={{ fontSize: 48, marginBottom: 20, filter: "grayscale(1) opacity(0.3)" }}>🛍</div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 11, letterSpacing: 2, color: "rgba(255,255,255,0.2)" }}>BAG IS EMPTY</div>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={`${item.id}-${item.size}`}
                style={{ display: "flex", gap: 16, paddingBottom: 24, marginBottom: 24, borderBottom: "1px solid var(--border)" }}
              >
                <div
                  style={{
                    width: 80, height: 80,
                    background: `radial-gradient(circle, ${item.color}15, #111)`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 36, flexShrink: 0,
                    border: "1px solid var(--border)",
                  }}
                >
                  {item.emoji}
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: "var(--display)", fontSize: 16, letterSpacing: 1, marginBottom: 4 }}>{item.name}</div>
                  <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "rgba(255,255,255,0.3)", letterSpacing: 1, marginBottom: 14 }}>
                    SIZE {item.size} · ₹{INR(item.price)}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <button
                      style={{ width: 28, height: 28, border: "1px solid rgba(255,255,255,0.15)", background: "none", cursor: "none", color: "#fff", fontSize: 16 }}
                      onClick={() => onUpdateQty(item.id, item.size, -1)}
                    >−</button>
                    <span style={{ fontFamily: "var(--mono)", fontSize: 13 }}>{item.qty}</span>
                    <button
                      style={{ width: 28, height: 28, border: "1px solid rgba(255,255,255,0.15)", background: "none", cursor: "none", color: "#fff", fontSize: 16 }}
                      onClick={() => onUpdateQty(item.id, item.size, 1)}
                    >+</button>
                    <button
                      style={{ marginLeft: "auto", background: "none", border: "none", cursor: "none", fontFamily: "var(--mono)", fontSize: 10, color: "rgba(255,255,255,0.2)", letterSpacing: 1 }}
                      onClick={() => onRemove(item.id, item.size)}
                    >
                      REMOVE
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div style={{ padding: "20px 28px 32px", borderTop: "1px solid var(--border)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <span style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: 2, color: "rgba(255,255,255,0.4)" }}>TOTAL</span>
              <span style={{ fontFamily: "var(--display)", fontSize: 28, color: "var(--cyan)" }}>₹{INR(total)}</span>
            </div>
            <button
              className="btn-fill"
              style={{ width: "100%", padding: "18px" }}
              onClick={onCheckout}
              onMouseEnter={() => setCursorBig(true)}
              onMouseLeave={() => setCursorBig(false)}
            >
              CHECKOUT →
            </button>
          </div>
        )}
      </div>
    </>
  );
}
