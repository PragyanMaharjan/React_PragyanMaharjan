import { createContext, useContext, useMemo, useState } from 'react'

const AuthContext = createContext(null)
const VALID_PHONE = '+254712345678'

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => localStorage.getItem('peoplely-authenticated') === 'true',
  )
  const [phone, setPhone] = useState(() => localStorage.getItem('peoplely-phone') || '')

  const login = (phoneNumber) => {
    if (phoneNumber !== VALID_PHONE) {
      return { success: false, message: 'Please enter the demo number +254712345678.' }
    }
    localStorage.setItem('peoplely-authenticated', 'true')
    localStorage.setItem('peoplely-phone', phoneNumber)
    setPhone(phoneNumber)
    setIsAuthenticated(true)
    return { success: true }
  }

  const logout = () => {
    localStorage.removeItem('peoplely-authenticated')
    localStorage.removeItem('peoplely-phone')
    setPhone('')
    setIsAuthenticated(false)
  }

  const value = useMemo(
    () => ({ isAuthenticated, phone, login, logout }),
    [isAuthenticated, phone],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within an AuthProvider')
  return context
}

export { VALID_PHONE }