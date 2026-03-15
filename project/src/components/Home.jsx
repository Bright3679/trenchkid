import { useEffect, useRef } from 'react'
import '../styles/Home.css'

const Home = () => {
  const particlesRef = useRef(null)

  useEffect(() => {
    const container = particlesRef.current
    if (!container) return
    for (let i = 0; i < 28; i++) {
      const p = document.createElement('div')
      p.className = 'particle'
      p.style.cssText = `
        left: ${Math.random() * 100}%;
        bottom: ${Math.random() * 20}%;
        width: ${Math.random() > 0.7 ? 3 : 2}px;
        height: ${Math.random() > 0.7 ? 3 : 2}px;
        animation-duration: ${6 + Math.random() * 10}s;
        animation-delay: ${Math.random() * 8}s;
        --dx: ${(Math.random() - 0.5) * 60}px;
      `
      container.appendChild(p)
    }
    return () => { container.innerHTML = '' }
  }, [])

  return (
    <section className="home-section">
      <div className="animated-bg">
        <div className="grid-overlay" />
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div className="particles" ref={particlesRef} />
        <div className="scanline" />
      </div>

      <div className="home-content">
        <div className="logo-container">
          <h1 className="brand-logo">TRENCHKID</h1>
          <p className="brand-tagline">Minimal. Modern. You.</p>
        </div>
      </div>
    </section>
  )
}

export default Home