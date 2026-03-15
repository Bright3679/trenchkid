import { ShoppingCart, User } from "lucide-react"
import { useCart } from "../context/CartContext"
import { useState } from "react"

const Navigation = ({ activeSection, setActiveSection }) => {
  const { setIsCartOpen, cartItems } = useCart()
  const cartCount = cartItems.reduce((t, item) => t + item.quantity, 0)
  const [hovered, setHovered] = useState(null)

  const links = [
    { id: "home", label: "Home" },
    { id: "shop", label: "Shop" },
    { id: "contact", label: "Contact" },
  ]

  const s = {
    nav: {
      position: "fixed",
      top: 0,
      width: "100%",
      background: "rgba(8,8,8,0.92)",
      backdropFilter: "blur(18px)",
      WebkitBackdropFilter: "blur(18px)",
      borderBottom: "1px solid rgba(255,255,255,0.06)",
      zIndex: 1000,
    },
    inner: {
      maxWidth: "1300px",
      margin: "auto",
      padding: "22px 40px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    },
    brand: {
      fontFamily: "'Bebas Neue', sans-serif",
      color: "#fff",
      fontSize: "22px",
      letterSpacing: "0.35em",
      cursor: "pointer",
      transition: "opacity 0.2s",
      userSelect: "none",
    },
    links: {
      display: "flex",
      gap: "36px",
      listStyle: "none",
      margin: 0,
      padding: 0,
    },
    navBtn: (id) => ({
      background: "none",
      border: "none",
      color: activeSection === id || hovered === id
        ? "#fff"
        : "rgba(255,255,255,0.45)",
      cursor: "pointer",
      fontFamily: "'DM Sans', sans-serif",
      fontSize: "11px",
      fontWeight: 400,
      letterSpacing: "0.22em",
      textTransform: "uppercase",
      padding: "4px 0",
      position: "relative",
      transition: "color 0.25s",
    }),
    underline: (id) => ({
      position: "absolute",
      bottom: "-2px",
      left: 0,
      height: "1px",
      background: "#fff",
      width: activeSection === id || hovered === id ? "100%" : "0%",
      transition: "width 0.3s cubic-bezier(0.4,0,0.2,1)",
    }),
    icons: {
      display: "flex",
      gap: "20px",
      alignItems: "center",
    },
    iconBtn: {
      background: "none",
      border: "none",
      cursor: "pointer",
      color: "rgba(255,255,255,0.7)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "4px",
      transition: "color 0.2s",
      position: "relative",
    },
    divider: {
      width: "1px",
      height: "18px",
      background: "rgba(255,255,255,0.12)",
    },
    badge: {
      position: "absolute",
      top: "-7px",
      right: "-9px",
      background: "#fff",
      color: "#000",
      fontSize: "9px",
      fontWeight: 500,
      letterSpacing: "0.04em",
      minWidth: "16px",
      height: "16px",
      padding: "0 4px",
      borderRadius: "8px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'DM Sans', sans-serif",
    },
  }

  return (
    <>
      {/* Load fonts once — move to index.html <head> if preferred */}
      <link
        href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500&display=swap"
        rel="stylesheet"
      />

      <header style={s.nav}>
        <div style={s.inner}>

          {/* Brand */}
          <div style={s.brand} onClick={() => setActiveSection("home")}>
            TRENCHKID
          </div>

          {/* Links */}
          <nav>
            <ul style={s.links}>
              {links.map(({ id, label }) => (
                <li key={id}>
                  <button
                    style={s.navBtn(id)}
                    onClick={() => setActiveSection(id)}
                    onMouseEnter={() => setHovered(id)}
                    onMouseLeave={() => setHovered(null)}
                  >
                    {label}
                    <span style={s.underline(id)} />
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Icons */}
          <div style={s.icons}>

            {/* Account */}
            <button
              style={s.iconBtn}
              onClick={() => setActiveSection("account")}
              onMouseEnter={e => e.currentTarget.style.color = "#fff"}
              onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.7)"}
            >
              <User size={18} strokeWidth={1.4} />
            </button>

            {/* Divider */}
            <div style={s.divider} />

            {/* Cart */}
            <button
              style={{ ...s.iconBtn, position: "relative" }}
              onClick={() => setIsCartOpen(true)}
              onMouseEnter={e => e.currentTarget.style.color = "#fff"}
              onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.7)"}
            >
              <ShoppingCart size={18} strokeWidth={1.4} />
              {cartCount > 0 && (
                <span style={s.badge}>{cartCount}</span>
              )}
            </button>

          </div>
        </div>
      </header>
    </>
  )
}

export default Navigation