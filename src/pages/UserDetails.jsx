import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Globe, Mail, MapPin, Phone, Building2, ExternalLink, AlertCircle } from 'lucide-react'
import AppShell from '../components/AppShell'
import { getUserById } from '../services/userService'

export default function UserDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    getUserById(id, controller.signal)
      .then(setUser)
      .catch((err) => { if (err.name !== 'AbortError') setError(err.message || 'Something went wrong.') })
      .finally(() => { if (!controller.signal.aborted) setLoading(false) })
    return () => controller.abort()
  }, [id])

  if (loading) return <AppShell><div className="state-panel"><div className="spinner" /><h3>Loading profile</h3><p>Getting the details ready...</p></div></AppShell>
  if (error || !user) return <AppShell><div className="state-panel error-panel"><AlertCircle size={30} /><h3>Profile unavailable</h3><p>{error || 'We could not find this person.'}</p><button className="secondary-button" onClick={() => navigate('/home')}>Back to directory</button></div></AppShell>

  const initials = user.name.split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase()

  return (
    <AppShell>
      <button className="back-link" onClick={() => navigate('/home')}><ArrowLeft size={17} /> Back to directory</button>
      <section className="profile-header">
        <div className="profile-avatar">{initials}</div>
        <div className="profile-heading-copy"><div className="eyebrow"><span className="eyebrow-line" /> PEOPLE PROFILE</div><h1>{user.name}</h1><p>@{user.username} <span className="profile-separator">·</span> {user.company.name}</p></div>
        <span className="profile-id">ID #{String(user.id).padStart(3, '0')}</span>
      </section>
      <div className="detail-grid">
        <section className="detail-card">
          <div className="detail-card-heading"><div className="detail-icon"><Mail size={18} /></div><div><h2>Contact information</h2><p>Ways to get in touch</p></div></div>
          <div className="detail-row"><span>Email address</span><a href={`mailto:${user.email}`}>{user.email}</a></div>
          <div className="detail-row"><span>Phone number</span><a href={`tel:${user.phone}`}>{user.phone}</a></div>
          <div className="detail-row"><span>Website</span><a href={`https://${user.website}`} target="_blank" rel="noreferrer">{user.website} <ExternalLink size={13} /></a></div>
        </section>
        <section className="detail-card">
          <div className="detail-card-heading"><div className="detail-icon peach-icon"><MapPin size={18} /></div><div><h2>Address</h2><p>Location details</p></div></div>
          <div className="address-block"><strong>{user.address.street}, {user.address.suite}</strong><span>{user.address.city}, {user.address.zipcode}</span><small>Coordinates: {user.address.geo.lat}, {user.address.geo.lng}</small></div>
        </section>
        <section className="detail-card company-card">
          <div className="detail-card-heading"><div className="detail-icon mint-icon"><Building2 size={18} /></div><div><h2>Company</h2><p>Professional information</p></div></div>
          <h3>{user.company.name}</h3>
          <p className="company-catchphrase">“{user.company.catchPhrase}”</p>
          <div className="company-bs">{user.company.bs}</div>
        </section>
        <section className="detail-card profile-summary">
          <div className="detail-card-heading"><div className="detail-icon blue-icon"><Globe size={18} /></div><div><h2>Profile overview</h2><p>Directory record</p></div></div>
          <p>This profile is part of the Peoplely directory. Use the contact information to connect with {user.name.split(' ')[0]}.</p>
          <button className="secondary-button" onClick={() => navigate('/home')}>Return to all people <ArrowLeft size={15} /></button>
        </section>
      </div>
    </AppShell>
  )
}