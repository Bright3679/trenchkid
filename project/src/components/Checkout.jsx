import { useState } from 'react'
import { useCart } from '../context/CartContext'
import { supabase } from '../lib/supabase'
import './Checkout.css'

const Checkout = ({ onClose }) => {
  const { cartItems, totalPrice, clearCart } = useCart()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: ''
  })
  const [orderComplete, setOrderComplete] = useState(false)
  const [processing, setProcessing] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setProcessing(true)

    const orderData = {
      customer_name: formData.name,
      customer_email: formData.email,
      customer_phone: formData.phone,
      shipping_address: `${formData.address}, ${formData.city}, ${formData.zipCode}`,
      total_amount: totalPrice,
      status: 'pending',
      items: cartItems
    }

    const { error } = await supabase
      .from('orders')
      .insert([orderData])

    if (error) {
      console.error('Error creating order:', error)
      alert('Failed to process order. Please try again.')
      setProcessing(false)
    } else {
      setOrderComplete(true)
      setProcessing(false)
      setTimeout(() => {
        clearCart()
        onClose()
      }, 3000)
    }
  }

  return (
    <div className="checkout-overlay" onClick={onClose}>
      <div className="checkout-panel" onClick={e => e.stopPropagation()}>
        <div className="checkout-header">
          <h2>Checkout</h2>
          <button className="close-checkout" onClick={onClose}>×</button>
        </div>

        {orderComplete ? (
          <div className="order-complete">
            <div className="success-icon">✓</div>
            <h3>Order Placed Successfully!</h3>
            <p>Thank you for your purchase.</p>
            <p>We'll send a confirmation email to {formData.email}</p>
          </div>
        ) : (
          <>
            <div className="checkout-content">
              <div className="checkout-summary">
                <h3>Order Summary</h3>
                <div className="summary-items">
                  {cartItems.map(item => (
                    <div key={`${item.id}-${item.size}`} className="summary-item">
                      <span>{item.name} (Size: {item.size}) × {item.quantity}</span>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="summary-total">
                  <span>Total:</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
              </div>

              <form className="checkout-form" onSubmit={handleSubmit}>
                <h3>Shipping Information</h3>

                <div className="form-row">
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-row">
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-row">
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-row">
                  <input
                    type="text"
                    name="address"
                    placeholder="Street Address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-row-group">
                  <input
                    type="text"
                    name="city"
                    placeholder="City"
                    value={formData.city}
                    onChange={handleChange}
                    required
                  />
                  <input
                    type="text"
                    name="zipCode"
                    placeholder="ZIP Code"
                    value={formData.zipCode}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button type="submit" className="place-order-btn" disabled={processing}>
                  {processing ? 'Processing...' : 'Place Order'}
                </button>
              </form>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default Checkout
