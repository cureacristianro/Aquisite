import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCookies } from 'react-cookie'
import axios from 'axios'
import Nav from '../components/Nav'

const MyOrders = () => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [cookies] = useCookies(['UserId'])
  const navigate = useNavigate()

  useEffect(() => {
    if (!cookies.UserId) return
    axios
      .get(`http://localhost:8000/my-orders?userId=${cookies.UserId}`)
      .then(res => setOrders(res.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [cookies.UserId])

  const formatDate = (dateStr) => {
    const d = new Date(dateStr)
    return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
  }

  return (
    <>
      <Nav minimal={true} setShowModal={() => {}} showModal={false} />

      <div className="page">
        <div className="page-header">
          <h1 className="page-title">My Orders</h1>
          <p className="page-subtitle">Your purchase history</p>
        </div>

        {loading ? (
          <div className="loading">Loading orders…</div>
        ) : orders.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🛍️</div>
            <div className="empty-state-title">No orders yet</div>
            <p style={{ marginBottom: 24 }}>Head to the marketplace to find something you love.</p>
            <button className="btn btn-primary" onClick={() => navigate('/dashboard')}>
              Browse Products
            </button>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map(order => (
              <div
                key={order.order_id}
                className="order-card"
                onClick={() => navigate(`/product/${order.productId}`)}
                style={{ cursor: 'pointer' }}
              >
                <img
                  className="order-img"
                  src={order.productImage || 'https://placehold.co/72x72/1c2236/7a8299?text=?'}
                  alt={order.productName}
                  onError={e => { e.target.src = 'https://placehold.co/72x72/1c2236/7a8299?text=?' }}
                />

                <div className="order-info">
                  <div className="order-name">{order.productName}</div>
                  <div className="order-meta">
                    Qty: {order.quantity} &nbsp;·&nbsp; {formatDate(order.createdAt)}
                  </div>
                  <div style={{ marginTop: 6 }}>
                    <span className={`badge badge-success`}>
                      {order.status}
                    </span>
                  </div>
                </div>

                <div className="order-total">
                  {order.total?.toLocaleString()} €
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  )
}

export default MyOrders
