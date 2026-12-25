import { useEffect, useMemo, useState } from 'react'
import { AlertCircle, ArrowUpRight, Users, Building2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import AppShell from '../components/AppShell'
import SearchBar from '../components/SearchBar'
import UserCard from '../components/UserCard'
import { getUsers } from '../services/userService'

export default function Home() {
  const [users, setUsers] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const controller = new AbortController()
    getUsers(controller.signal)
      .then(setUsers)
      .catch((err) => { if (err.name !== 'AbortError') setError(err.message || 'Something went wrong.') })
      .finally(() => { if (!controller.signal.aborted) setLoading(false) })
    return () => controller.abort()
  }, [])

  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase()
    if (!query) return users
    return users.filter((user) =>
      [user.name, user.username, user.email, user.company.name, user.address.city]
        .some((value) => value.toLowerCase().includes(query)),
    )
  }, [users, search])

  return (
    <AppShell>
      <section className="page-heading">
        <div>
          <div className="eyebrow"><span className="eyebrow-line" /> DIRECTORY</div>
          <h1>Meet your <span>people.</span></h1>
          <p>Explore the directory and find the details you need.</p>
        </div>
        <div className="heading-stat"><div className="stat-icon"><Users size={20} /></div><div><strong>{loading ? '—' : users.length}</strong><span>People listed</span></div></div>
      </section>

      <section className="directory-toolbar">
        <div><h2>All people <span className="count-pill">{loading ? '…' : filteredUsers.length}</span></h2><p>Browse profiles from your directory</p></div>
        <SearchBar value={search} onChange={setSearch} />
      </section>

      {loading && <div className="state-panel"><div className="spinner" /><h3>Loading your directory</h3><p>Fetching the latest people for you...</p></div>}
      {error && !loading && <div className="state-panel error-panel"><AlertCircle size={30} /><h3>We couldn't load the directory</h3><p>{error}</p><button className="secondary-button" onClick={() => window.location.reload()}>Try again</button></div>}
      {!loading && !error && filteredUsers.length === 0 && <div className="state-panel"><div className="empty-icon"><Users size={26} /></div><h3>No people found</h3><p>Try another name, email address or company.</p><button className="secondary-button" onClick={() => setSearch('')}>Clear search</button></div>}
      {!loading && !error && filteredUsers.length > 0 && (
        <div className="user-grid">
          {filteredUsers.map((user) => <UserCard key={user.id} user={user} onClick={() => navigate(`/users/${user.id}`)} />)}
        </div>
      )}
      <div className="directory-note"><Building2 size={16} /><span>Directory data provided by JSONPlaceholder</span><a href="https://jsonplaceholder.typicode.com/users" target="_blank" rel="noreferrer">View API <ArrowUpRight size={14} /></a></div>
    </AppShell>
  )
}