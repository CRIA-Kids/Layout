"use client"

import { useState, useEffect } from "react"

interface MascotProps {
  mood?: "happy" | "excited" | "encouraging" | "celebrating" | "thinking"
  size?: "small" | "medium" | "large"
  message?: string
  showMessage?: boolean
}

export function Mascot({ mood = "happy", size = "medium", message, showMessage = false }: MascotProps) {
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    if (mood === "celebrating" || mood === "excited") {
      setIsAnimating(true)
      const timer = setTimeout(() => setIsAnimating(false), 2000)
      return () => clearTimeout(timer)
    }
  }, [mood])

  const getSizeClasses = () => {
    switch (size) {
      case "small":
        return "w-16 h-16 text-4xl"
      case "large":
        return "w-32 h-32 text-8xl"
      default:
        return "w-24 h-24 text-6xl"
    }
  }

  const getMascotEmoji = () => {
    switch (mood) {
      case "excited":
        return "🦉"
      case "encouraging":
        return "🦉"
      case "celebrating":
        return "🦉"
      case "thinking":
        return "🦉"
      default:
        return "🦉"
    }
  }

  const getAnimationClasses = () => {
    if (mood === "celebrating") {
      return isAnimating ? "animate-bounce" : ""
    }
    if (mood === "excited") {
      return isAnimating ? "animate-pulse" : ""
    }
    return ""
  }

  return (
    <div className="flex flex-col items-center">
      <div
        className={`
          ${getSizeClasses()}
          ${getAnimationClasses()}
          bg-gradient-to-br from-green-400 to-green-600 
          rounded-full flex items-center justify-center
          shadow-lg border-4 border-white
          transition-all duration-300 hover:scale-110
        `}
      >
        <span className="filter drop-shadow-sm">{getMascotEmoji()}</span>
      </div>

      {showMessage && message && (
        <div className="mt-3 bg-white rounded-2xl px-4 py-2 shadow-lg border-2 border-green-200 relative">
          <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white border-l-2 border-t-2 border-green-200 rotate-45"></div>
          <p className="text-sm font-medium text-green-800 text-center whitespace-nowrap">{message}</p>
        </div>
      )}
    </div>
  )
}
