import { useNavigate } from 'react-router-dom'
import Nav from '../components/Nav'

const CheckoutSuccess = () => {
  const navigate = useNavigate()

  return (
    <>
      <Nav minimal={true} setShowModal={() => {}} showModal={false} />
      <div className="success-page">
        <div className="success-icon">✅</div>
        <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 32 }}>Order Confirmed!</h1>
        <p style={{ color: 'var(--text-muted)', maxWidth: 400 }}>
          Thank you for your purchase on Aquisite. You can track your order in My Orders.
        </p>
        <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
          <button className="btn btn-primary" onClick={() => navigate('/my-orders')}>
            View My Orders
          </button>
          <button className="btn btn-ghost" onClick={() => navigate('/dashboard')}>
            Keep Shopping
          </button>
        </div>
      </div>
    </>
  )
}

export default CheckoutSuccess
