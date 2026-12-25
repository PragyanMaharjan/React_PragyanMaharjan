import { ArrowUpRight, Mail, MapPin } from 'lucide-react'

const avatarColors = ['lavender', 'peach', 'mint', 'blue', 'pink', 'yellow']

export default function UserCard({ user, onClick }) {
  const initials = user.name.split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase()
  const color = avatarColors[(user.id - 1) % avatarColors.length]

  return (
    <button className="user-card" onClick={onClick} type="button" aria-label={`View ${user.name} details`}>
      <div className="card-top">
        <div className={`avatar ${color}`}>{initials}</div>
        <span className="card-arrow"><ArrowUpRight size={18} /></span>
      </div>
      <h3>{user.name}</h3>
      <p className="username">@{user.username}</p>
      <div className="card-meta"><Mail size={15} /><span>{user.email}</span></div>
      <div className="card-meta"><MapPin size={15} /><span>{user.address.city}</span></div>
      <div className="company-tag">{user.company.name}</div>
    </button>
  )
}