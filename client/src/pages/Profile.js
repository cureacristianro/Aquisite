import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCookies } from 'react-cookie'
import axios from 'axios'
import Nav from '../components/Nav'

const Profile = () => {
  const [cookies] = useCookies(['UserId'])
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [saved, setSaved] = useState(false)

  const [formData, setFormData] = useState({
    user_id: cookies.UserId,
    user_name: '',
    phone: '',
    address: '',
    about: '',
    profileImage: '',
    products: [],
  })

  useEffect(() => {
    if (cookies.UserId) {
      axios
        .get(`http://localhost:8000/user?userId=${cookies.UserId}`)
        .then(res => { if (res.data) setFormData(res.data) })
    }
  }, [cookies.UserId])

  const handleChange = e => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async e => {
    e.preventDefault()
    setLoading(true)
    setSaved(false)
    try {
      const res = await axios.put('http://localhost:8000/user', { formData })
      if (res.status === 200) {
        setSaved(true)
        setTimeout(() => navigate('/dashboard'), 800)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Nav minimal={true} setShowModal={() => {}} showModal={false} />

      <div className="form-page">
        {/* Profile header preview */}
        {(formData.profileImage || formData.user_name) && (
          <div className="profile-header">
            <img
              className="profile-avatar"
              src={formData.profileImage || 'https://placehold.co/80x80/1c2236/7a8299?text=?'}
              alt="avatar"
              onError={e => { e.target.src = 'https://placehold.co/80x80/1c2236/7a8299?text=?' }}
            />
            <div>
              <div className="profile-name">{formData.user_name || 'Your Name'}</div>
              <div className="profile-email">{formData.about || 'No bio yet'}</div>
            </div>
          </div>
        )}

        <h1 className="form-page-title">Your Profile</h1>
        <p className="form-page-subtitle">Update your personal details and preferences.</p>

        <div className="form-card">
          <form onSubmit={handleSubmit}>

            <div className="field">
              <label>Display name</label>
              <input
                type="text"
                name="user_name"
                placeholder="Your name"
                value={formData.user_name || ''}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label>Phone</label>
              <input
                type="tel"
                name="phone"
                placeholder="+40 700 000 000"
                value={formData.phone || ''}
                onChange={handleChange}
              />
            </div>

            <div className="field">
              <label>Address</label>
              <input
                type="text"
                name="address"
                placeholder="Street, City, Country"
                value={formData.address || ''}
                onChange={handleChange}
              />
            </div>

            <div className="field">
              <label>Bio</label>
              <textarea
                name="about"
                placeholder="Tell buyers a bit about yourself…"
                value={formData.about || ''}
                onChange={handleChange}
              />
            </div>

            <div className="field">
              <label>Profile photo URL</label>
              <input
                type="text"
                name="profileImage"
                placeholder="https://…"
                value={formData.profileImage || ''}
                onChange={handleChange}
              />
              {formData.profileImage && (
                <div className="img-preview">
                  <img
                    src={formData.profileImage}
                    alt="preview"
                    style={{ height: 100, objectFit: 'cover' }}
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
              {saved ? '✓ Saved!' : loading ? 'Saving…' : 'Save Profile'}
            </button>
          </form>
        </div>
      </div>
    </>
  )
}

export default Profile
