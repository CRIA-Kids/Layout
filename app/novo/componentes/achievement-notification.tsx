"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"

interface AchievementNotificationProps {
  achievement: {
    title: string
    description: string
    icon: string
  } | null
  onClose: () => void
}

export function AchievementNotification({ achievement, onClose }: AchievementNotificationProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (achievement) {
      setIsVisible(true)
      const timer = setTimeout(() => {
        setIsVisible(false)
        setTimeout(onClose, 300) // Wait for animation to complete
      }, 3000)

      return () => clearTimeout(timer)
    }
  }, [achievement, onClose])

  if (!achievement) return null

  return (
    <div
      className={`
        fixed top-20 left-1/2 transform -translate-x-1/2 z-50 transition-all duration-300
        ${isVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"}
      `}
    >
      <Card className="p-4 bg-gradient-to-r from-yellow-400 to-orange-500 border-2 border-yellow-300 shadow-lg">
        <div className="flex items-center gap-3 text-white">
          <div className="text-3xl animate-bounce">{achievement.icon}</div>
          <div>
            <h4 className="font-bold text-lg">Conquista Desbloqueada!</h4>
            <p className="text-sm opacity-90">{achievement.title}</p>
          </div>
          <div className="text-2xl animate-pulse">🎉</div>
        </div>
      </Card>
    </div>
  )
}
