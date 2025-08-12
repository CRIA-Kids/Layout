"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

export type UserType = "child" | "parent" | "teacher"

export interface User {
  id: string
  name: string
  email?: string
  type: UserType
  avatar?: string
  parentId?: string // Para crianças, ID do pai/responsável
  classroomId?: string // Para crianças e professores
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string, userType: UserType) => Promise<boolean>
  register: (name: string, email: string, password: string, userType: UserType, parentId?: string) => Promise<boolean>
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simular carregamento do usuário do localStorage
    const savedUser = localStorage.getItem("user")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string, userType: UserType): Promise<boolean> => {
    setIsLoading(true)

    // Simular autenticação
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const mockUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: email.split("@")[0],
      email,
      type: userType,
      avatar: `/placeholder.svg?height=40&width=40&query=${userType} avatar`,
    }

    setUser(mockUser)
    localStorage.setItem("user", JSON.stringify(mockUser))
    setIsLoading(false)
    return true
  }

  const register = async (
    name: string,
    email: string,
    password: string,
    userType: UserType,
    parentId?: string,
  ): Promise<boolean> => {
    setIsLoading(true)

    // Simular registro
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const mockUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email: userType !== "child" ? email : undefined,
      type: userType,
      avatar: `/placeholder.svg?height=40&width=40&query=${userType} avatar`,
      parentId,
    }

    setUser(mockUser)
    localStorage.setItem("user", JSON.stringify(mockUser))
    setIsLoading(false)
    return true
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("user")
  }

  return <AuthContext.Provider value={{ user, login, register, logout, isLoading }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
