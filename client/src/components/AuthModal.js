import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { useCookies } from 'react-cookie'

const AuthModal = ({ setShowModal, isSignUp, setIsSignUp }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const [, setCookie] = useCookies(['UserId', 'AuthToken'])
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    if (isSignUp && password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }
    setLoading(true)
    try {
      const response = await axios.post(
        `http://localhost:8000/${isSignUp ? 'signup' : 'login'}`,
        { email, password }
      )
      setCookie('AuthToken', response.data.token)
      setCookie('UserId', response.data.userId)
      if (response.status === 201) {
        navigate(isSignUp ? '/profile' : '/dashboard')
      }
    } catch (err) {
      const data = err.response?.data
      if (!data) {
        setError('Something went wrong. Please try again.')
      } else if (typeof data === 'string') {
        setError(data)
      } else if (data.message) {
        setError(data.message)
      } else if (data.error) {
        setError(data.error)
      } else {
        setError('Something went wrong. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && setShowModal(false)}>
      <div className="auth-modal">
        <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>

        <h2 className="modal-title">{isSignUp ? 'Create account' : 'Welcome back'}</h2>
        <p className="modal-sub">
          {isSignUp
            ? 'Join Aquisite and start buying or selling today.'
            : 'Log in to access your dashboard.'}
        </p>

        {error && <div className="form-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label>Email address</label>
            <input
              type="email"
              placeholder="you@example.com"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>

          <div className="field">
            <label>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              required
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>

          {isSignUp && (
            <div className="field">
              <label>Confirm password</label>
              <input
                type="password"
                placeholder="••••••••"
                required
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
              />
            </div>
          )}

          <button className="btn btn-primary" style={{ width: '100%' }} type="submit" disabled={loading}>
            {loading ? 'Please wait…' : isSignUp ? 'Create Account' : 'Log In'}
          </button>
        </form>

        <div className="modal-toggle">
          {isSignUp ? 'Already have an account?' : "Don't have an account?"}
          <button onClick={() => setIsSignUp(!isSignUp)}>
            {isSignUp ? 'Log In' : 'Sign Up'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default AuthModal
