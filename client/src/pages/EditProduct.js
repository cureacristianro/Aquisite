import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useCookies } from 'react-cookie'
import axios from 'axios'
import Nav from '../components/Nav'

const CATEGORIES = [
  { value: 'electronics', label: '💻 Electronics' },
  { value: 'fashion',     label: '👗 Fashion' },
  { value: 'auto',        label: '🚗 Auto' },
  { value: 'real_estate', label: '🏠 Real Estate' },
  { value: 'sport',       label: '⚽ Sport' },
  { value: 'art',         label: '🎨 Art' },
  { value: 'diy',         label: '🔧 DIY' },
  { value: 'services',    label: '🛠️ Services' },
]

const EditProduct = () => {
  const { productId } = useParams()
  const [cookies] = useCookies(['UserId'])
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  const [formData, setFormData] = useState({
    name: '',
    category: '',
    description: '',
    location: '',
    price: '',
    stock: '',
    productImage: '',
    ownerId: '',
    product_id: '',
    createdAt: '',
    sold: false,
  })

  useEffect(() => {
    axios
      .get(`http://localhost:8000/product?productId=${productId}`)
      .then(res => setFormData(res.data))
      .catch(() => navigate('/my-products'))
  }, [productId, navigate])

  const handleChange = e => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async e => {
    e.preventDefault()
    setLoading(true)
    try {
      await axios.put('http://localhost:8000/product', {
        productId,
        userId: cookies.UserId,
        formData
      })
      navigate(`/product/${productId}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Nav minimal={true} setShowModal={() => {}} showModal={false} />

      <div className="form-page">
        <h1 className="form-page-title">Edit Product</h1>
        <p className="form-page-subtitle">Update your listing details below.</p>

        <div className="form-card">
          <form onSubmit={handleSubmit}>

            <div className="field">
              <label>Product name</label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="field">
              <label>Category</label>
              <div className="radio-group">
                {CATEGORIES.map(c => (
                  <span key={c.value}>
                    <input
                      type="radio"
                      id={`cat_${c.value}`}
                      name="category"
                      value={c.value}
                      className="radio-pill"
                      checked={formData.category === c.value}
                      onChange={handleChange}
                    />
                    <label htmlFor={`cat_${c.value}`}>{c.label}</label>
                  </span>
                ))}
              </div>
            </div>

            <div className="field">
              <label>Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
              />
            </div>

            <div className="field">
              <label>Location</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="field">
                <label>Price (€)</label>
                <input
                  type="number"
                  name="price"
                  min="0"
                  step="0.01"
                  value={formData.price}
                  onChange={handleChange}
                />
              </div>
              <div className="field">
                <label>Stock</label>
                <input
                  type="number"
                  name="stock"
                  min="0"
                  value={formData.stock}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="field">
              <label>Product image URL</label>
              <input
                type="text"
                name="productImage"
                value={formData.productImage}
                onChange={handleChange}
              />
              {formData.productImage && (
                <div className="img-preview">
                  <img
                    src={formData.productImage}
                    alt="preview"
                    onError={e => { e.target.style.display = 'none' }}
                  />
                </div>
              )}
            </div>

            <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
              <button className="btn btn-primary" style={{ flex: 1 }} type="submit" disabled={loading}>
                {loading ? 'Saving…' : 'Save Changes'}
              </button>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => navigate(`/product/${productId}`)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}

export default EditProduct
