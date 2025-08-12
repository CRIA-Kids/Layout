"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Trophy, Sparkles } from "lucide-react"

interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  unlocked: boolean
  unlockedAt?: Date
}

interface AchievementCelebrationProps {
  achievement: Achievement | null
  onClose: () => void
}

export function AchievementCelebration({ achievement, onClose }: AchievementCelebrationProps) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (achievement) {
      setShow(true)
    }
  }, [achievement])

  if (!achievement || !show) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="bg-gradient-to-br from-yellow-400 via-orange-400 to-red-400 p-8 text-center max-w-sm w-full relative overflow-hidden">
        {/* Sparkle animations */}
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 20 }).map((_, i) => (
            <Sparkles
              key={i}
              className={`absolute w-4 h-4 text-white animate-ping`}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${1 + Math.random()}s`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10">
          {/* Trophy icon */}
          <div className="mb-4">
            <div className="w-20 h-20 mx-auto bg-white/20 rounded-full flex items-center justify-center mb-4 animate-bounce">
              <Trophy className="w-10 h-10 text-white" />
            </div>
          </div>

          {/* Achievement icon */}
          <div className="text-6xl mb-4 animate-pulse">{achievement.icon}</div>

          {/* Achievement info */}
          <h2 className="text-2xl font-bold text-white mb-2">Nova Conquista!</h2>
          <h3 className="text-xl font-semibold text-white mb-2">{achievement.title}</h3>
          <p className="text-white/90 mb-6">{achievement.description}</p>

          {/* Celebration message */}
          <div className="bg-white/20 rounded-lg p-4 mb-6">
            <p className="text-white font-semibold">Parabéns! Você desbloqueou uma nova conquista!</p>
          </div>

          <Button
            onClick={() => {
              setShow(false)
              setTimeout(onClose, 300)
            }}
            className="bg-white text-orange-600 hover:bg-gray-100 font-bold px-8 py-2"
          >
            Continuar
          </Button>
        </div>
      </Card>
    </div>
  )
}
