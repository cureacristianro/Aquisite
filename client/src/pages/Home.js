import { useState } from 'react'
import Nav from '../components/Nav'
import AuthModal from '../components/AuthModal'

const FEATURES = [
  { icon: '⚡', label: 'Instant purchase' },
  { icon: '🔒', label: 'Secure checkout' },
  { icon: '📦', label: 'Fast delivery' },
  { icon: '🌍', label: 'Pan-European' },
]

const Home = () => {
  const [showModal, setShowModal] = useState(false)
  const [isSignUp, setIsSignUp] = useState(true)

  return (
    <>
      <Nav
        minimal={false}
        setShowModal={setShowModal}
        showModal={showModal}
        setIsSignUp={setIsSignUp}
      />

      <div className="home-page">
        <div className="home-grid-bg" />

        <div className="home-content">
          <div className="home-eyebrow">
            Modern E-Commerce Platform
          </div>

          <h1 className="home-title">
            Shop smarter.<br />
            <span className="accent">Sell faster.</span>
          </h1>

          <p className="home-subtitle">
            Aquisite connects buyers and sellers across Europe. Electronics, fashion, art, and more — all in one clean, fast marketplace.
          </p>

          <div className="home-cta">
            <button
              className="btn btn-primary btn-lg"
              onClick={() => { setIsSignUp(true); setShowModal(true) }}
            >
              Start Shopping
            </button>
            <button
              className="btn btn-ghost btn-lg"
              onClick={() => { setIsSignUp(false); setShowModal(true) }}
            >
              Log In
            </button>
          </div>

          <div style={{
            display: 'flex',
            gap: '24px',
            justifyContent: 'center',
            marginTop: '48px',
            flexWrap: 'wrap'
          }}>
            {FEATURES.map(f => (
              <div key={f.label} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '13px',
                color: 'var(--text-muted)'
              }}>
                <span>{f.icon}</span>
                <span>{f.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {showModal && (
        <AuthModal
          setShowModal={setShowModal}
          isSignUp={isSignUp}
          setIsSignUp={setIsSignUp}
        />
      )}
    </>
  )
}

export default Home
