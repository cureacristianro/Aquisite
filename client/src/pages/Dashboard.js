import { useEffect, useState } from 'react'
import axios from 'axios'
import Nav from '../components/Nav'
import ProductCard from '../components/ProductCard'

const CATEGORIES = [
  { value: 'all',         label: 'All' },
  { value: 'electronics', label: '💻 Electronics' },
  { value: 'fashion',     label: '👗 Fashion' },
  { value: 'auto',        label: '🚗 Auto' },
  { value: 'real_estate', label: '🏠 Real Estate' },
  { value: 'sport',       label: '⚽ Sport' },
  { value: 'art',         label: '🎨 Art' },
  { value: 'diy',         label: '🔧 DIY' },
  { value: 'services',    label: '🛠️ Services' },
]

const Dashboard = () => {
  const [products, setProducts]     = useState([])
  const [topSellers, setTopSellers] = useState([])
  const [search, setSearch]         = useState('')
  const [category, setCategory]     = useState('all')
  const [loading, setLoading]       = useState(true)

  useEffect(() => {
    Promise.all([
      axios.get('http://localhost:8000/products'),
      axios.get('http://localhost:8000/top-sellers'),
    ]).then(([prodRes, sellerRes]) => {
      setProducts(prodRes.data)
      setTopSellers(sellerRes.data)
    }).finally(() => setLoading(false))
  }, [])

  const filteredProducts = products.filter(p => {
    const matchSearch   = p.name.toLowerCase().includes(search.toLowerCase())
    const matchCategory = category === 'all' || p.category === category
    return matchSearch && matchCategory
  })

  return (
    <>
      <Nav minimal={true} setShowModal={() => {}} showModal={false} />

      <div className="page">
        <div className="page-header">
          <h1 className="page-title">Marketplace</h1>
          <p className="page-subtitle">Discover products from sellers across Europe</p>
        </div>

        {/* Filter bar */}
        <div className="filter-bar">
          <input
            className="search-input"
            type="text"
            placeholder="Search products…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <div className="category-tabs" style={{ marginBottom: '32px' }}>
          {CATEGORIES.map(c => (
            <button
              key={c.value}
              className={`category-tab${category === c.value ? ' active' : ''}`}
              onClick={() => setCategory(c.value)}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Products */}
        {loading ? (
          <div className="loading">Loading products…</div>
        ) : filteredProducts.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🛍️</div>
            <div className="empty-state-title">No products found</div>
            <p>Try a different search or category.</p>
          </div>
        ) : (
          <div className="products-grid">
            {filteredProducts.map(product => (
              <ProductCard key={product.product_id} product={product} />
            ))}
          </div>
        )}

        {/* Top Sellers */}
        {topSellers.length > 0 && (
          <>
            <h2 className="section-title">Top Sellers</h2>
            <div className="sellers-grid">
              {topSellers.map(user => (
                <div key={user.user_id} className="seller-card">
                  <img
                    className="seller-avatar"
                    src={user.profileImage || 'https://placehold.co/64x64/1c2236/7a8299?text=?'}
                    alt={user.name}
                    onError={e => { e.target.src = 'https://placehold.co/64x64/1c2236/7a8299?text=?' }}
                  />
                  <div className="seller-name">{user.name || 'Anonymous'}</div>
                  <div className="seller-count">{user.productsCount} listing{user.productsCount !== 1 ? 's' : ''}</div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </>
  )
}

export default Dashboard
