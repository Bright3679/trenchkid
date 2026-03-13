import { useState } from 'react'

import GlobalStyles from "./styles/GlobalStyles";

import Cursor        from "./components/Cursor";
import MarqueeBanner from "./components/MarqueeBanner";
import Navbar        from "./components/Navbar";
import FullMenu      from "./components/FullMenu";

import ProductModal  from "./components/ProductModal";
import CartPanel     from "./components/CartPanel";
import PaymentModal  from "./components/PaymentModal";

import HomePage    from "./pages/HomePage";
import ShopPage    from "./pages/ShopPage";
import ContactPage from "./pages/ContactPage";

import TrenchKid from './trenchkid (1)'
import './App.css'

export default function App() {
  // ── Routing ────────────────────────────────────────
  const [page,     setPage]     = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  // ── Cursor ─────────────────────────────────────────
  const [cursorBig, setCursorBig] = useState(false);

  // ── Product modal ──────────────────────────────────
  const [selected, setSelected] = useState(null);

  // ── Cart ───────────────────────────────────────────
  const [cart,     setCart]     = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const addToCart = (item, size) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id && i.size === size);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id && i.size === size ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...item, size, qty: 1 }];
    });
    setSelected(null);
    setCartOpen(true);
  };

  const removeFromCart = (id, size) =>
    setCart((prev) => prev.filter((i) => !(i.id === id && i.size === size)));

  const updateQty = (id, size, delta) =>
    setCart((prev) =>
      prev.map((i) =>
        i.id === id && i.size === size ? { ...i, qty: Math.max(1, i.qty + delta) } : i
      )
    );

  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  // ── Payment ────────────────────────────────────────
  const [payOpen, setPayOpen] = useState(false);

  const handleCheckout = () => { setCartOpen(false); setPayOpen(true); };
  const handlePaySuccess = () => {
    setCart([]);
    setPayOpen(false);
    setCartOpen(false);
  };

  return (
    <div style={{ background: "#0a0a0a", minHeight: "100vh", color: "#f0f0f0", fontFamily: "var(--body)", cursor: "none" }}>
      <GlobalStyles />
      <Cursor big={cursorBig} />

      {/* ── Top ticker ──────────────────────────────── */}
      <MarqueeBanner />

      {/* ── Navigation ──────────────────────────────── */}
      <Navbar
        page={page}
        setPage={setPage}
        cart={cart}
        setCartOpen={setCartOpen}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        setCursorBig={setCursorBig}
      />

      {/* ── Full-screen menu ────────────────────────── */}
      {menuOpen && (
        <FullMenu
          page={page}
          setPage={setPage}
          setMenuOpen={setMenuOpen}
          setSelected={setSelected}
          setCursorBig={setCursorBig}
        />
      )}

      {/* ── Page content ────────────────────────────── */}
      {!menuOpen && page === "home" && (
        <HomePage
          setPage={setPage}
          setSelected={setSelected}
          setCursorBig={setCursorBig}
        />
      )}

      {!menuOpen && page === "shop" && (
        <ShopPage
          setSelected={setSelected}
          setCursorBig={setCursorBig}
        />
      )}

      {!menuOpen && page === "contact" && (
        <ContactPage setCursorBig={setCursorBig} />
      )}

      {/* ── Overlays ────────────────────────────────── */}
      {selected && (
        <ProductModal
          product={selected}
          onClose={() => setSelected(null)}
          onAddToCart={addToCart}
          setCursorBig={setCursorBig}
        />
      )}

      {cartOpen && (
        <CartPanel
          cart={cart}
          onClose={() => setCartOpen(false)}
          onUpdateQty={updateQty}
          onRemove={removeFromCart}
          onCheckout={handleCheckout}
          setCursorBig={setCursorBig}
        />
      )}

      {payOpen && (
        <PaymentModal
          total={cartTotal}
          onClose={() => setPayOpen(false)}
          onSuccess={handlePaySuccess}
          setCursorBig={setCursorBig}
        />
      )}
    </div>
  );
}
