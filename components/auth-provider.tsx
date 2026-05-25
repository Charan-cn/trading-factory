"use client"

import type React from "react"

import { createContext, useContext, useState, useEffect } from "react"
import { useToast } from "@/hooks/use-toast"

type User = {
  id: string
  name: string
  email: string
} | null

type AuthContextType = {
  user: User
  login: (email: string, password: string) => Promise<{ success: boolean; message: string }>
  register: (name: string, email: string, password: string) => Promise<{ success: boolean; message: string }>
  logout: () => void
  isLoading: boolean
}

// Mock user database - DO NOT use hardcoded passwords in a real application
const MOCK_USERS = [
  {
    id: "1",
    name: "Demo User",
    email: "demo@example.com",
    password: "password123",
  },
  {
    id: "2",
    name: "Test User",
    email: "test@example.com",
    password: "test123",
  },
]

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User>(null)
  const [isLoading, setIsLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    // Check if user is stored in localStorage
    const storedUser = localStorage.getItem("user")
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (error) {
        console.error("Failed to parse stored user:", error)
        localStorage.removeItem("user")
      }
    }
    setIsLoading(false)
  }, [])

  // Improved email validation function with stricter requirements
  const isValidEmail = (email: string): boolean => {
    // This regex checks for:
    // - At least one character before the @ symbol
    // - At least one character after the @ symbol
    // - A domain with at least one dot
    // - At least two characters after the last dot (TLD)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
    return emailRegex.test(email)
  }

  const login = async (email: string, password: string) => {
    try {
      console.log("Auth provider login attempt:", { email, passwordLength: password.length })

      // Basic validation
      if (!email || !password) {
        return { success: false, message: "Email and password are required" }
      }

      // Email validation
      if (!isValidEmail(email)) {
        return { success: false, message: "Please enter a valid email address (e.g., name@example.com)" }
      }

      // Simplified password validation - just check if it exists
      if (!password) {
        return { success: false, message: "Password is required" }
      }

      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 500))

      // For demo purposes, allow login with demo credentials
      if (email === "demo@example.com" && password === "password123") {
        const userToStore = {
          id: "1",
          name: "Demo User",
          email: "demo@example.com",
        }

        setUser(userToStore)
        localStorage.setItem("user", JSON.stringify(userToStore))

        toast({
          title: "Login successful",
          description: `Welcome back, Demo User!`,
        })

        return { success: true, message: "Login successful" }
      }

      // Check if user exists in mock database
      const foundUser = MOCK_USERS.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password)

      if (foundUser) {
        // Create a user object without the password
        const userToStore = {
          id: foundUser.id,
          name: foundUser.name,
          email: foundUser.email,
        }

        setUser(userToStore)
        localStorage.setItem("user", JSON.stringify(userToStore))

        toast({
          title: "Login successful",
          description: `Welcome back, ${foundUser.name}!`,
        })

        return { success: true, message: "Login successful" }
      }

      // If no user found with matching credentials
      return { success: false, message: "Invalid email or password" }
    } catch (error) {
      console.error("Login error:", error)
      return { success: false, message: "An unexpected error occurred" }
    }
  }

  const register = async (name: string, email: string, password: string) => {
    try {
      // Basic validation
      if (!name || !email || !password) {
        return { success: false, message: "All fields are required" }
      }

      // Name validation
      if (name.trim().length < 2) {
        return { success: false, message: "Name must be at least 2 characters" }
      }

      // Email validation
      if (!isValidEmail(email)) {
        return { success: false, message: "Please enter a valid email address (e.g., name@example.com)" }
      }

      // Password length validation
      if (password.length < 5) {
        return { success: false, message: "Password must be at least 5 characters" }
      }

      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 500))

      // Check if email already exists in mock database
      if (MOCK_USERS.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
        return { success: false, message: "Email is already registered" }
      }

      // Create new user
      const newUser = {
        id: `user-${Date.now()}`,
        name,
        email,
      }

      // In a real app, we would save to database here
      // For our mock, we'll just set the current user
      setUser(newUser)
      localStorage.setItem("user", JSON.stringify(newUser))

      toast({
        title: "Registration successful",
        description: `Welcome to Trading Factory, ${name}!`,
      })

      return { success: true, message: "Registration successful" }
    } catch (error) {
      console.error("Registration error:", error)
      return { success: false, message: "An unexpected error occurred" }
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("user")
    toast({
      title: "Logged out",
      description: "You have been successfully logged out",
    })
  }

  return <AuthContext.Provider value={{ user, login, register, logout, isLoading }}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
