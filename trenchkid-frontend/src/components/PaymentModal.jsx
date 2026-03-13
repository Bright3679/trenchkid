import { useState } from "react";
import { INR } from "../others/constants";

export default function PaymentModal({ total, onClose, onSuccess, setCursorBig }) {
  const [paid, setPaid] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", card: "", expiry: "", cvv: "" });

  const handlePay = (e) => {
    e.preventDefault();
    setPaid(true);
    setTimeout(() => {
      onSuccess();
      setPaid(false);
    }, 3500);
  };

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  return (
    <>
      <div className="overlay" onClick={() => !paid && onClose()} />
      <div className="modal-wrap">
        <div className="modal-box" style={{ maxWidth: 540, padding: "56px 52px" }}>

          {paid ? (
            /* Success screen */
            <div style={{ textAlign: "center", padding: "20px 0" }}>
              <div style={{ fontSize: 60, marginBottom: 20, animation: "pulse 1s infinite" }}>✓</div>
              <div style={{ fontFamily: "var(--display)", fontSize: 44, color: "var(--cyan)", letterSpacing: 4, marginBottom: 12 }}>
                ORDER PLACED
              </div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "rgba(255,255,255,0.4)", letterSpacing: 2, lineHeight: 2 }}>
                CONFIRMATION SENT TO YOUR EMAIL<br />
                STAY TUNED FOR DISPATCH UPDATE
              </div>
            </div>
          ) : (
            <>
              <div style={{ marginBottom: 44 }}>
                <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: 3, color: "var(--cyan)", marginBottom: 12 }}>// PAYMENT</div>
                <div style={{ fontFamily: "var(--display)", fontSize: 44, letterSpacing: 4, marginBottom: 8 }}>CHECKOUT</div>
                <div style={{ fontFamily: "var(--mono)", fontSize: 12, color: "rgba(255,255,255,0.3)", letterSpacing: 1 }}>
                  TOTAL: ₹{INR(total)}
                </div>
              </div>

              <form onSubmit={handlePay} style={{ display: "flex", flexDirection: "column", gap: 30 }}>
                {/* Personal info */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
                  <div>
                    <label>FULL NAME</label>
                    <input type="text" placeholder="John Doe" required value={form.name} onChange={set("name")} />
                  </div>
                  <div>
                    <label>EMAIL</label>
                    <input type="email" placeholder="you@email.com" required value={form.email} onChange={set("email")} />
                  </div>
                </div>

                {/* Card details */}
                <div style={{ borderTop: "1px solid var(--border)", paddingTop: 30 }}>
                  <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: 2, color: "rgba(255,255,255,0.3)", marginBottom: 24 }}>
                    CARD DETAILS
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                    <div>
                      <label>CARD NUMBER</label>
                      <input
                        type="text" placeholder="0000 0000 0000 0000" maxLength={19} required
                        value={form.card}
                        onChange={(e) => setForm((f) => ({ ...f, card: e.target.value.replace(/\D/g, "").replace(/(\d{4})/g, "$1 ").trim() }))}
                      />
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
                      <div>
                        <label>EXPIRY</label>
                        <input type="text" placeholder="MM / YY" maxLength={7} required value={form.expiry} onChange={set("expiry")} />
                      </div>
                      <div>
                        <label>CVV</label>
                        <input type="text" placeholder="•••" maxLength={4} required value={form.cvv} onChange={set("cvv")} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
                  <button
                    type="button" className="btn-neon" style={{ flex: 1 }}
                    onClick={onClose}
                    onMouseEnter={() => setCursorBig(true)} onMouseLeave={() => setCursorBig(false)}
                  >
                    <span>← BACK</span>
                  </button>
                  <button
                    type="submit" className="btn-fill" style={{ flex: 2, padding: "16px" }}
                    onMouseEnter={() => setCursorBig(true)} onMouseLeave={() => setCursorBig(false)}
                  >
                    PAY ₹{INR(total)} →
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </>
  );
}
