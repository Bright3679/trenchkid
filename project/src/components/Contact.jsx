import { useState, useRef } from 'react'
import '../styles/Contact.css'

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [focused, setFocused] = useState(null)
  const [sending, setSending] = useState(false)
  const formRef = useRef(null)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSending(true)
    setTimeout(() => {
      setSending(false)
      setSubmitted(true)
      setTimeout(() => {
        setFormData({ name: '', email: '', message: '' })
        setSubmitted(false)
      }, 4000)
    }, 1200)
  }

  const contactLinks = [
    { label: 'Email', value: 'hello@trenchkid.com', href: 'mailto:hello@trenchkid.com' },
    { label: 'Instagram', value: '@trenchkid', href: 'https://instagram.com/trenchkid' },
    { label: 'Phone', value: '+1 (555) 123-4567', href: 'tel:+15551234567' },
  ]

  return (
    <section className="contact-section">

      {/* Decorative lines */}
      <div className="contact-deco">
        <span /><span /><span />
      </div>

      <div className="contact-container">

        {/* Left col */}
        <div className="contact-left">
          <span className="contact-eyebrow">Contact</span>
          <h2 className="contact-title">Let's<br />Talk.</h2>
          <p className="contact-desc">
            Questions, collabs, press — drop us a line and we'll get back within 24 hours.
          </p>

          <ul className="contact-links">
            {contactLinks.map(({ label, value, href }) => (
              <li key={label}>
                <span className="link-label">{label}</span>
                <a href={href} className="link-value">{value}</a>
              </li>
            ))}
          </ul>

          <div className="contact-tag">SS 2025 — TRENCHKID™</div>
        </div>

        {/* Right col — form */}
        <div className="contact-right">
          {submitted ? (
            <div className="success-state">
              <div className="success-icon">
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                  <path d="M5 14l7 7L23 7" stroke="#e8ff47" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3>Message Sent</h3>
              <p>We'll be in touch soon.</p>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit} ref={formRef}>

              <div className={`field ${focused === 'name' || formData.name ? 'active' : ''}`}>
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  autoComplete="off"
                  value={formData.name}
                  onChange={handleChange}
                  onFocus={() => setFocused('name')}
                  onBlur={() => setFocused(null)}
                  required
                />
                <div className="field-line" />
              </div>

              <div className={`field ${focused === 'email' || formData.email ? 'active' : ''}`}>
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  autoComplete="off"
                  value={formData.email}
                  onChange={handleChange}
                  onFocus={() => setFocused('email')}
                  onBlur={() => setFocused(null)}
                  required
                />
                <div className="field-line" />
              </div>

              <div className={`field field-textarea ${focused === 'message' || formData.message ? 'active' : ''}`}>
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={() => setFocused('message')}
                  onBlur={() => setFocused(null)}
                  required
                />
                <div className="field-line" />
              </div>

              <button
                type="submit"
                className={`submit-btn ${sending ? 'sending' : ''}`}
                disabled={sending}
              >
                <span className="btn-text">{sending ? 'Sending...' : 'Send Message'}</span>
                <span className="btn-arrow">
                  {sending
                    ? <span className="dot-loader"><i/><i/><i/></span>
                    : <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M1 8h14M9 2l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                  }
                </span>
              </button>

            </form>
          )}
        </div>

      </div>
    </section>
  )
}

export default Contact