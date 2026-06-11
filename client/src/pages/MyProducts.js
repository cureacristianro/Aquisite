import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCookies } from 'react-cookie'
import axios from 'axios'
import ProductCard from '../components/ProductCard'
import Nav from '../components/Nav'

const MyProducts = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [cookies] = useCookies(['UserId'])
  const navigate = useNavigate()

  useEffect(() => {
    axios
      .get(`http://localhost:8000/my-products?userId=${cookies.UserId}`)
      .then(res => setProducts(res.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [cookies.UserId])

  return (
    <>
      <Nav minimal={true} setShowModal={() => {}} showModal={false} />

      <div className="page">
        <div className="page-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h1 className="page-title">My Listings</h1>
            <p className="page-subtitle">{products.length} product{products.length !== 1 ? 's' : ''} listed</p>
          </div>
          <button className="btn btn-primary" onClick={() => navigate('/add-product')}>
            + Add Product
          </button>
        </div>

        {loading ? (
          <div className="loading">Loading your products…</div>
        ) : products.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📦</div>
            <div className="empty-state-title">No listings yet</div>
            <p style={{ marginBottom: 24 }}>Start selling by listing your first product.</p>
            <button className="btn btn-primary" onClick={() => navigate('/add-product')}>
              List a Product
            </button>
          </div>
        ) : (
          <div className="products-grid">
            {products.map(product => (
              <ProductCard key={product.product_id} product={product} />
            ))}
          </div>
        )}
      </div>
    </>
  )
}

export default MyProducts
