import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import useAuth from './hooks/useAuth'

const ProtectedRoute = ({ children }) => {
  const location = useLocation()
  const { isAuthenticated } = useAuth()

  if (isAuthenticated === null) {
    return null
  }

  if (!isAuthenticated) {
    return <Navigate to='/' replace state={{ from: location }} />
  }

  return children
}

export default ProtectedRoute
