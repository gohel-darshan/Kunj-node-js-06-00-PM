import React, { createContext, useEffect, useMemo, useState } from 'react'
import authService from '../services/authService'

export const AuthContext = createContext({
  user: null,
  isAuthenticated: null,
  login: async () => {},
  signup: async () => {},
  logout: async () => {}
})

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(null)

  useEffect(() => {
    let isMounted = true

    const loadSession = async () => {
      try {
        const data = await authService.getSession()
        if (isMounted) {
          setUser(data.user)
          setIsAuthenticated(true)
        }
      } catch (error) {
        if (isMounted) {
          setUser(null)
          setIsAuthenticated(false)
        }
      }
    }

    loadSession()

    return () => {
      isMounted = false
    }
  }, [])

  const login = async (credentials) => {
    const response = await authService.login(credentials)
    setUser(response.user)
    setIsAuthenticated(true)
    return response
  }

  const signup = async (payload) => {
    const response = await authService.signup(payload)
    return response
  }

  const logout = async () => {
    await authService.logout()
    setUser(null)
    setIsAuthenticated(false)
  }

  const value = useMemo(() => ({
    user,
    isAuthenticated,
    login,
    logout,
    signup
  }), [user, isAuthenticated])

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider