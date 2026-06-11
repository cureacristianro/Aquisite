import { useNavigate } from 'react-router-dom'

const CATEGORY_EMOJIS = {
  electronics: '💻',
  fashion: '👗',
  auto: '🚗',
  real_estate: '🏠',
  sport: '⚽',
  art: '🎨',
  diy: '🔧',
  services: '🛠️',
}

const ProductCard = ({ product }) => {
  const navigate = useNavigate()

  return (
    <div
      className="product-card"
      onClick={() => navigate(`/product/${product.product_id}`)}
    >
      <img
        className="product-card-img"
        src={product.productImage || 'https://placehold.co/400x300/131829/7a8299?text=No+Image'}
        alt={product.name}
        onError={e => { e.target.src = 'https://placehold.co/400x300/131829/7a8299?text=No+Image' }}
      />

      <div className="product-card-body">
        <span className="badge badge-muted">
          {CATEGORY_EMOJIS[product.category] || '📦'}&nbsp;{product.category?.replace('_', ' ') || 'Other'}
        </span>

        <div className="product-card-name">{product.name}</div>

        <div className="product-card-meta">
          <span className="product-card-price">{product.price?.toLocaleString() || '—'} €</span>
          {product.stock !== undefined && (
            <span className="product-card-location">
              {product.stock > 0
                ? `${product.stock} in stock`
                : <span style={{ color: 'var(--danger)' }}>Out of stock</span>}
            </span>
          )}
        </div>

        {product.location && (
          <div className="product-card-location">📍 {product.location}</div>
        )}
      </div>
    </div>
  )
}

export default ProductCard
