import React, { createContext, useContext, useState, useEffect } from 'react'
import { userService } from './api'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if user is logged in on app start
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    try {
      const user = await userService.getUserByEmail(email)
      if (user && user.password === password) {
        setUser(user)
        localStorage.setItem('user', JSON.stringify(user))
        return { success: true, user }
      } else {
        return { success: false, error: 'Invalid email or password' }
      }
    } catch (error) {
      return { success: false, error: 'Login failed. Please try again.' }
    }
  }

  const register = async (userData) => {
    try {
      // Check if user already exists
      const existingUser = await userService.getUserByEmail(userData.email)
      if (existingUser) {
        return { success: false, error: 'User with this email already exists' }
      }

      const newUser = await userService.createUser({
        ...userData,
        createdAt: new Date().toISOString()
      })
      
      setUser(newUser)
      localStorage.setItem('user', JSON.stringify(newUser))
      return { success: true, user: newUser }
    } catch (error) {
      return { success: false, error: 'Registration failed. Please try again.' }
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
  }

  const value = {
    user,
    login,
    register,
    logout,
    loading,
    isAuthenticated: !!user
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
