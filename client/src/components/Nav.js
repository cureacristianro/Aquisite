import { useNavigate, useLocation } from 'react-router-dom'
import { useCookies } from 'react-cookie'
import axios from 'axios'

const Nav = ({ minimal, setShowModal, showModal, setIsSignUp }) => {
  const navigate = useNavigate()
  const location = useLocation()
  const [cookies, , removeCookie] = useCookies(['UserId', 'AuthToken'])
  const isLoggedIn = !!cookies.AuthToken

  const handleSignOut = async () => {
    try {
      await axios.post('http://localhost:8000/logout', {}, { withCredentials: true })
    } catch (_) {}
    removeCookie('UserId')
    removeCookie('AuthToken')
    navigate('/')
  }

  const navLink = (label, path) => (
    <button
      className={`nav-link${location.pathname === path ? ' active' : ''}`}
      onClick={() => navigate(path)}
    >
      {label}
    </button>
  )

  return (
    <nav className="nav">
      {/* Logo */}
      <div className="nav-logo" onClick={() => navigate(isLoggedIn ? '/dashboard' : '/')}>
        Aqui<span>site</span>
      </div>

      {/* Links */}
      {!minimal && !isLoggedIn && (
        <div className="nav-links" />
      )}

      {minimal && (
        <div className="nav-links">
          {navLink('Shop', '/dashboard')}
          {navLink('My Products', '/my-products')}
          {navLink('My Orders', '/my-orders')}
          {navLink('Profile', '/profile')}
          {navLink('Sell', '/add-product')}
        </div>
      )}

      {/* Actions */}
      <div className="nav-actions">
        {!isLoggedIn && !minimal && (
          <>
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => { setIsSignUp(false); setShowModal(true) }}
              disabled={showModal}
            >
              Log In
            </button>
            <button
              className="btn btn-primary btn-sm"
              onClick={() => { setIsSignUp(true); setShowModal(true) }}
              disabled={showModal}
            >
              Sign Up
            </button>
          </>
        )}
        {minimal && (
          <button className="btn btn-ghost btn-sm" onClick={handleSignOut}>
            Sign Out
          </button>
        )}
      </div>
    </nav>
  )
}

export default Nav
