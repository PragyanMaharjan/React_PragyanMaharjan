import { useState } from 'react'
import { ArrowRight, LockKeyhole, Phone, Users, ShieldCheck } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')
  const [touched, setTouched] = useState(false)
  const navigate = useNavigate()
  const { login } = useAuth()

  const validate = (value) => {
    const normalizedValue = value.trim()
    if (!normalizedValue) return 'Phone number is required.'
    if (!/^\+254\d{9}$/.test(normalizedValue)) return 'Enter a valid number in +254XXXXXXXXX format.'
    return ''
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setTouched(true)
    const validationError = validate(phone)
    if (validationError) {
      setError(validationError)
      return
    }
    const result = login(phone.trim())
    if (!result.success) {
      setError(result.message)
      return
    }
    setError('')
    navigate('/home')
  }

  return (
    <div className="login-page">
      <div className="login-decoration decoration-one" />
      <div className="login-decoration decoration-two" />
      <header className="login-brand"><span className="brand-mark"><Users size={19} /></span><span>peoplely<span className="brand-dot">.</span></span></header>
      <div className="login-layout">
        <section className="login-intro">
          <div className="eyebrow"><span className="eyebrow-line" /> YOUR PEOPLE, ONE PLACE</div>
          <h1>Good connections<br /><span>start here.</span></h1>
          <p>A simple space to discover people, explore profiles and keep useful details close at hand.</p>
          <div className="intro-proof"><span className="proof-icon"><ShieldCheck size={18} /></span><span>Simple, secure demo access</span></div>
          <div className="intro-orbit orbit-a" /><div className="intro-orbit orbit-b" />
        </section>
        <section className="login-card">
          <div className="login-card-icon"><LockKeyhole size={22} /></div>
          <p className="card-kicker">WELCOME BACK</p>
          <h2>Sign in to Peoplely</h2>
          <p className="login-subtitle">Enter your phone number to continue to your directory.</p>
          <form onSubmit={handleSubmit} noValidate>
            <label className="field-label" htmlFor="phone">Phone number</label>
            <div className={`phone-input ${error ? 'input-error' : ''}`}>
              <Phone size={18} />
              <input id="phone" type="tel" inputMode="tel" placeholder="+254712345678" value={phone} onChange={(e) => { setPhone(e.target.value); if (touched) setError(validate(e.target.value)) }} onBlur={() => setTouched(true)} />
            </div>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="primary-button login-submit" type="submit">Continue <ArrowRight size={18} /></button>
          </form>
          <div className="demo-note"><span className="demo-dot" /><span>Demo number: <strong>+254712345678</strong></span></div>
          <p className="login-terms">By continuing, you agree to our demo terms of use.</p>
        </section>
      </div>
      <div className="login-bottom">© 2025 Peoplely <span>Made for people-first experiences</span></div>
    </div>
  )
}