import { useState } from 'react'
import { CartProvider } from './context/CartContext'
import Navigation from './components/Navigation'
import Home from './components/Home'
import Shop from './components/Shop'
import Contact from './components/Contact'
import Cart from './components/Cart'
import Checkout from './components/Checkout'
import Account from './components/accounts'
import './App.css'

function App() {

  const [activeSection, setActiveSection] = useState('home')
  const [showCheckout, setShowCheckout] = useState(false)

  return (
    <CartProvider>

      <div className="app">

        <Navigation
          activeSection={activeSection}
          setActiveSection={setActiveSection}
        />

        <main className="main-content">

          {activeSection === 'home' && <Home />}
          {activeSection === 'shop' && <Shop />}
          {activeSection === 'contact' && <Contact />}
          {activeSection === 'account' && <Account />}

        </main>

        <Cart onCheckout={() => setShowCheckout(true)} />

        {showCheckout && (
          <Checkout onClose={() => setShowCheckout(false)} />
        )}

      </div>

    </CartProvider>
  )
}

export default App