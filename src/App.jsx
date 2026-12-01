function App() {
  return (
    <div className="site-shell">
      <div className="ambient-background" aria-hidden="true">
        <div className="aurora aurora--one" />
        <div className="aurora aurora--two" />
        <div className="aurora aurora--three" />
        <div className="aurora aurora--four" />
      </div>

      <main className="hero">
        <div className="hero-content">
          <span className="eyebrow">
            <span className="status-dot" />
            Former Old school game cheats website. Now idk what.
          </span>

          <h1 className="wordmark">
            noscreenlooking<span className="wordmark-domain">.com</span>
          </h1>

          <p className="subheading">Just a lil website thing. Idk what to do with it yet.</p>
        </div>
      </main>

      {/* Just for the vibes like. */}

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} noscreenlooking.com</span>
        <span className="footer-note">Hi :3</span>
      </footer>
    </div>
  )
}

export default App
