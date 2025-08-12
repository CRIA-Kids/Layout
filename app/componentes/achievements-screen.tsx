"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Lock } from "lucide-react"
import { useProgress } from "@/contexts/progress-context"
import { Mascot } from "@/components/mascot"
import { FloatingElements } from "@/components/floating-elements"

interface AchievementsScreenProps {
  onBack: () => void
}

export function AchievementsScreen({ onBack }: AchievementsScreenProps) {
  const { achievements, trophies } = useProgress()

  const unlockedAchievements = achievements.filter((a) => a.unlocked)
  const lockedAchievements = achievements.filter((a) => !a.unlocked)

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-400 to-purple-500 relative">
      <FloatingElements />

      {/* Header */}
      <div className="bg-white/90 backdrop-blur-sm border-b border-purple-200 px-4 py-3">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>

          <div className="text-center">
            <h2 className="font-bold text-purple-800">Conquistas</h2>
            <p className="text-sm text-purple-600">
              {unlockedAchievements.length} de {achievements.length}
            </p>
          </div>

          <div className="flex items-center gap-1 bg-yellow-100 px-3 py-1 rounded-full">
            <span className="text-2xl">🏆</span>
            <span className="text-sm font-bold text-yellow-700">{trophies}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <main className="px-4 py-6 relative z-10">
        <div className="max-w-md mx-auto space-y-6">
          <div className="text-center mb-6">
            <Mascot
              mood={unlockedAchievements.length > 0 ? "celebrating" : "encouraging"}
              size="medium"
              message={
                unlockedAchievements.length > 0
                  ? `Você tem ${unlockedAchievements.length} conquistas!`
                  : "Continue aprendendo para desbloquear conquistas!"
              }
              showMessage={true}
            />
          </div>

          {/* Unlocked Achievements */}
          {unlockedAchievements.length > 0 && (
            <div>
              <h3 className="text-xl font-bold text-white mb-4">Desbloqueadas</h3>
              <div className="space-y-3">
                {unlockedAchievements.map((achievement) => (
                  <Card
                    key={achievement.id}
                    className="p-4 bg-white/95 backdrop-blur-sm border-2 border-yellow-300 card-hover"
                  >
                    <div className="flex items-center gap-4">
                      <div className="text-4xl">{achievement.icon}</div>
                      <div className="flex-1">
                        <h4 className="font-bold text-purple-800">{achievement.title}</h4>
                        <p className="text-sm text-purple-600">{achievement.description}</p>
                        {achievement.unlockedAt && (
                          <p className="text-xs text-gray-500 mt-1">
                            Desbloqueada em {achievement.unlockedAt.toLocaleDateString()}
                          </p>
                        )}
                      </div>
                      <div className="text-2xl">✨</div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Locked Achievements */}
          {lockedAchievements.length > 0 && (
            <div>
              <h3 className="text-xl font-bold text-white mb-4">A Desbloquear</h3>
              <div className="space-y-3">
                {lockedAchievements.map((achievement) => (
                  <Card
                    key={achievement.id}
                    className="p-4 bg-white/60 backdrop-blur-sm border-2 border-gray-300 card-hover"
                  >
                    <div className="flex items-center gap-4">
                      <div className="text-4xl grayscale opacity-50">{achievement.icon}</div>
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-600">{achievement.title}</h4>
                        <p className="text-sm text-gray-500">{achievement.description}</p>
                      </div>
                      <Lock className="w-6 h-6 text-gray-400" />
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
