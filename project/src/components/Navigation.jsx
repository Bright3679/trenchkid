import { useCart } from '../context/CartContext'
import './Navigation.css'

const Navigation = ({ activeSection, setActiveSection }) => {
  const { totalItems, setIsCartOpen } = useCart()

  const handleCartClick = () => {
    setIsCartOpen(true)
  }

  return (
    <nav className="navigation">
      <div className="nav-logo" onClick={() => setActiveSection('home')}>
        TRENCHKID
      </div>

      <div className="nav-links">
        <button
          className={activeSection === 'home' ? 'active' : ''}
          onClick={() => setActiveSection('home')}
        >
          Home
        </button>
        <button
          className={activeSection === 'shop' ? 'active' : ''}
          onClick={() => setActiveSection('shop')}
        >
          Shop
        </button>
        <button
          className={activeSection === 'contact' ? 'active' : ''}
          onClick={() => setActiveSection('contact')}
        >
          Contact
        </button>
        <button className="cart-btn" onClick={handleCartClick}>
          Cart {totalItems > 0 && <span className="cart-count">({totalItems})</span>}
        </button>
      </div>
    </nav>
  )
}

export default Navigation
