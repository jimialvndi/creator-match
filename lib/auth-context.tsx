"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

interface User {
  id: string
  name: string
  email: string
  avatar: string
  isMember: boolean
  businessNiche?: string
  targetAudience?: string
  contentStyle?: string
  hasCompletedOnboarding: boolean
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  register: (name: string, email: string, password: string) => Promise<void>
  logout: () => void
  updateUserProfile: (data: Partial<User>) => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    // Check localStorage for existing user session
    const savedUser = localStorage.getItem("untanCreatorHubUser")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
  }, [])

  const login = async (email: string, password: string) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500))

    const mockUser: User = {
      id: "1",
      name: "Sarah Ahmad",
      email,
      avatar: "https://placehold.co/100x100?text=SA",
      isMember: true,
      hasCompletedOnboarding: false,
    }

    setUser(mockUser)
    localStorage.setItem("untanCreatorHubUser", JSON.stringify(mockUser))
  }

  const register = async (name: string, email: string, password: string) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500))

    const mockUser: User = {
      id: "1",
      name,
      email,
      avatar: `https://placehold.co/100x100?text=${name.slice(0, 2).toUpperCase()}`,
      isMember: false,
      hasCompletedOnboarding: false,
    }

    setUser(mockUser)
    localStorage.setItem("untanCreatorHubUser", JSON.stringify(mockUser))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("untanCreatorHubUser")
  }

  const updateUserProfile = (data: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...data }
      setUser(updatedUser)
      localStorage.setItem("untanCreatorHubUser", JSON.stringify(updatedUser))
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        updateUserProfile,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
