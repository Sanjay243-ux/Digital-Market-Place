import { createContext, useState, useContext, useEffect } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // Check if user is stored in localStorage
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
  }, [])

  const login = async (email, password) => {
    setLoading(true)
    // Stub: Replace with actual API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    const userData = { id: 1, email, name: email.split('@')[0] }
    setUser(userData)
    localStorage.setItem('user', JSON.stringify(userData))
    setLoading(false)
    return userData
  }

  const signup = async (name, email, password) => {
    setLoading(true)
    // Stub: Replace with actual API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    const userData = { id: 1, email, name }
    setUser(userData)
    localStorage.setItem('user', JSON.stringify(userData))
    setLoading(false)
    return userData
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
