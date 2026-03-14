import './Home.css'

const Home = () => {
  return (
    <section className="home-section">
      <div className="animated-bg">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>

      <div className="home-content">
        <div className="logo-container">
          <h1 className="brand-logo">TRENCHKID</h1>
          <p className="brand-tagline">Minimal. Modern. You.</p>
        </div>
      </div>

      <div className="scroll-indicator">
        <span>Scroll to explore</span>
        <div className="scroll-line"></div>
      </div>
    </section>
  )
}

export default Home
