import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useCookies } from 'react-cookie'
import Nav from '../components/Nav'

const ProductDetails = () => {
  const { productId } = useParams()
  const [product, setProduct] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [buying, setBuying] = useState(false)
  const [message, setMessage] = useState(null)
  const [cookies] = useCookies(['UserId'])
  const navigate = useNavigate()

  useEffect(() => {
    axios
      .get(`http://localhost:8000/product?productId=${productId}`)
      .then(res => setProduct(res.data))
      .catch(() => navigate('/dashboard'))
  }, [productId, navigate])

  if (!product) return <div className="loading">Loading…</div>

  const isOwner   = product.ownerId === cookies.UserId
  const inStock   = (product.stock || 0) > 0
  const isLoggedIn = !!cookies.UserId

  const handleDelete = async () => {
    if (!window.confirm('Delete this product?')) return
    await axios.delete(
      `http://localhost:8000/product?productId=${productId}&userId=${cookies.UserId}`
    )
    navigate('/my-products')
  }

  const handleBuy = async () => {
    if (!isLoggedIn) { setMessage({ type: 'error', text: 'Please log in to purchase.' }); return }
    setBuying(true)
    setMessage(null)
    try {
      await axios.post('http://localhost:8000/buy', {
        productId,
        userId: cookies.UserId,
        quantity
      })
      // Refresh product to get updated stock
      const res = await axios.get(`http://localhost:8000/product?productId=${productId}`)
      setProduct(res.data)
      setMessage({ type: 'success', text: `✅ Purchase successful! ${quantity} × ${product.name} ordered.` })
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Purchase failed. Please try again.' })
    } finally {
      setBuying(false)
    }
  }

  const CATEGORY_LABELS = {
    electronics: '💻 Electronics',
    fashion: '👗 Fashion',
    auto: '🚗 Auto',
    real_estate: '🏠 Real Estate',
    sport: '⚽ Sport',
    art: '🎨 Art',
    diy: '🔧 DIY',
    services: '🛠️ Services',
  }

  return (
    <>
      <Nav minimal={true} setShowModal={() => {}} showModal={false} />

      <div className="product-details-page">
        {/* Image */}
        <div className="product-details-img-wrap">
          <img
            className="product-details-img"
            src={product.productImage || 'https://placehold.co/600x450/131829/7a8299?text=No+Image'}
            alt={product.name}
            onError={e => { e.target.src = 'https://placehold.co/600x450/131829/7a8299?text=No+Image' }}
          />
        </div>

        {/* Info */}
        <div className="product-details-info">
          <div>
            <div className="product-details-category">
              {CATEGORY_LABELS[product.category] || product.category}
            </div>
            <h1 className="product-details-name">{product.name}</h1>
          </div>

          <div className="product-details-price">
            {product.price?.toLocaleString()} €
          </div>

          {product.location && (
            <div className="product-details-location">
              📍 <span>{product.location}</span>
            </div>
          )}

          {product.description && (
            <p className="product-details-desc">{product.description}</p>
          )}

          <div className="stock-info">
            Availability:{' '}
            {inStock
              ? <span className="stock-count">{product.stock} units in stock</span>
              : <span style={{ color: 'var(--danger)' }}>Out of stock</span>}
          </div>

          {/* Owner actions */}
          {isOwner && (
            <div className="owner-actions">
              <button
                className="btn btn-ghost"
                onClick={() => navigate(`/edit-product/${product.product_id}`)}
              >
                ✏️ Edit
              </button>
              <button className="btn btn-danger" onClick={handleDelete}>
                🗑 Delete
              </button>
            </div>
          )}

          {/* Buy box */}
          {!isOwner && inStock && (
            <div className="buy-box">
              <div className="qty-input">
                <label>Quantity</label>
                <input
                  type="number"
                  min="1"
                  max={product.stock}
                  value={quantity}
                  onChange={e => setQuantity(Math.min(Number(e.target.value), product.stock))}
                />
                <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>
                  Total: <strong style={{ color: 'var(--accent)' }}>
                    {(product.price * quantity).toLocaleString()} €
                  </strong>
                </span>
              </div>

              <button
                className="btn btn-primary btn-lg"
                style={{ width: '100%' }}
                onClick={handleBuy}
                disabled={buying}
              >
                {buying ? 'Processing…' : `Buy Now — ${(product.price * quantity).toLocaleString()} €`}
              </button>
            </div>
          )}

          {!isOwner && !inStock && (
            <div className="buy-box" style={{ textAlign: 'center' }}>
              <span style={{ color: 'var(--danger)' }}>This product is currently out of stock.</span>
            </div>
          )}

          {isOwner && (
            <div className="buy-box" style={{ textAlign: 'center' }}>
              <span style={{ color: 'var(--text-muted)' }}>You own this listing.</span>
            </div>
          )}

          {/* Purchase feedback */}
          {message && (
            <div style={{
              padding: '14px 18px',
              borderRadius: 'var(--radius-sm)',
              background: message.type === 'success'
                ? 'rgba(74,222,128,0.1)' : 'rgba(248,113,113,0.1)',
              border: `1px solid ${message.type === 'success'
                ? 'rgba(74,222,128,0.2)' : 'rgba(248,113,113,0.2)'}`,
              color: message.type === 'success' ? 'var(--success)' : 'var(--danger)',
              fontSize: 14
            }}>
              {message.text}
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default ProductDetails
