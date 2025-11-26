import { createContext, useContext, useEffect, useState } from 'react'
import { api } from '../services/api.js'
import { useNavigate } from 'react-router-dom'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const stored = localStorage.getItem('ops_user')
    if (stored) setUser(JSON.parse(stored))
  }, [])

  const login = async (username, password) => {
    const res = await api.post('/login', { username, password })
    setUser(res.data.user)
    localStorage.setItem('ops_user', JSON.stringify(res.data.user))
    navigate('/')
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('ops_user')
    navigate('/login')
  }

  const hasRole = roles => {
    if (!user) return false
    if (!roles || roles.length === 0) return true
    return roles.includes(user.role)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, hasRole }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
