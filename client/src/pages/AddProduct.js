import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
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

const AddProduct = () => {
  const [cookies] = useCookies(['UserId'])
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const [formData, setFormData] = useState({
    name: '',
    category: '',
    description: '',
    location: '',
    price: '',
    stock: '1',
    productImage: '',
  })

  const handleChange = e => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async e => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      const res = await axios.post('http://localhost:8000/product', {
        formData: { ...formData, user_id: cookies.UserId }
      })
      if (res.status === 201) navigate('/my-products')
    } catch (err) {
      setError('Failed to add product. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Nav minimal={true} setShowModal={() => {}} showModal={false} />

      <div className="form-page">
        <h1 className="form-page-title">List a Product</h1>
        <p className="form-page-subtitle">Fill in the details below to add your product to the marketplace.</p>

        {error && <div className="form-error">{error}</div>}

        <div className="form-card">
          <form onSubmit={handleSubmit}>

            <div className="field">
              <label>Product name</label>
              <input
                type="text"
                name="name"
                placeholder="e.g. Sony WH-1000XM5"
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
                      required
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
                placeholder="Describe your product…"
                required
                value={formData.description}
                onChange={handleChange}
              />
            </div>

            <div className="field">
              <label>Location</label>
              <input
                type="text"
                name="location"
                placeholder="e.g. Bucharest, Romania"
                required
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
                  placeholder="0"
                  min="0"
                  step="0.01"
                  required
                  value={formData.price}
                  onChange={handleChange}
                />
              </div>

              <div className="field">
                <label>Stock quantity</label>
                <input
                  type="number"
                  name="stock"
                  placeholder="1"
                  min="1"
                  required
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
                placeholder="https://…"
                required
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

            <button
              className="btn btn-primary"
              style={{ width: '100%', marginTop: '8px' }}
              type="submit"
              disabled={loading}
            >
              {loading ? 'Listing…' : 'List Product →'}
            </button>
          </form>
        </div>
      </div>
    </>
  )
}

export default AddProduct
