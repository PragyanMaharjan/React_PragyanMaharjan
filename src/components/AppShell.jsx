import { Users, LogOut, Sparkles } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function AppShell({ children }) {
  const { logout, phone } = useAuth()

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="/home" aria-label="Peoplely home">
          <span className="brand-mark"><Users size={19} /></span>
          <span>peoplely<span className="brand-dot">.</span></span>
        </a>
        <div className="topbar-right">
          <span className="signed-in"><span className="online-dot" /> Signed in as {phone}</span>
          <button className="icon-button logout-button" onClick={logout} aria-label="Log out" title="Log out">
            <LogOut size={17} /><span>Log out</span>
          </button>
        </div>
      </header>
      <main>{children}</main>
      <footer className="footer"><Sparkles size={14} /> A simple people directory built with React</footer>
    </div>
  )
}