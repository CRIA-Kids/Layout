"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Calendar, Trophy, Zap, Heart, Target, Users, Settings } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import { useProgress } from "@/contexts/progress-context"
import { Mascot } from "@/components/mascot"

interface ProfileScreenProps {
  onBack: () => void
}

export function ProfileScreen({ onBack }: ProfileScreenProps) {
  const { user, logout } = useAuth()
  const { xp, streak, trophies, achievements } = useProgress()
  const [activeTab, setActiveTab] = useState("stats")

  const unlockedAchievements = achievements.filter((a) => a.unlocked)
  const recentAchievements = unlockedAchievements
    .filter((a) => a.unlockedAt)
    .sort((a, b) => (b.unlockedAt?.getTime() || 0) - (a.unlockedAt?.getTime() || 0))
    .slice(0, 3)

  const level = Math.floor(xp / 100) + 1
  const xpForNextLevel = level * 100 - xp
  const progressToNextLevel = ((xp % 100) / 100) * 100

  // Mock data for family/parent info
  const parentInfo = {
    name: "Maria Silva",
    email: "maria.silva@email.com",
    phone: "(11) 99999-9999",
    relationship: "Mãe",
  }

  const weeklyStats = [
    { day: "Seg", completed: true, xp: 50 },
    { day: "Ter", completed: true, xp: 30 },
    { day: "Qua", completed: true, xp: 40 },
    { day: "Qui", completed: false, xp: 0 },
    { day: "Sex", completed: false, xp: 0 },
    { day: "Sáb", completed: false, xp: 0 },
    { day: "Dom", completed: false, xp: 0 },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-400 to-purple-500">
      {/* Header */}
      <div className="bg-white/90 backdrop-blur-sm border-b border-indigo-200 px-4 py-3">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h2 className="font-bold text-indigo-800">Meu Perfil</h2>
          <Button variant="ghost" size="sm" onClick={logout}>
            <Settings className="w-5 h-5" />
          </Button>
        </div>
      </div>

      <main className="px-4 py-6">
        <div className="max-w-md mx-auto space-y-6">
          {/* Profile Header */}
          <Card className="bg-white/95 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center gap-4 mb-4">
                <Avatar className="w-16 h-16">
                  <AvatarImage src={user?.avatar || "/placeholder.svg"} />
                  <AvatarFallback className="bg-gradient-to-r from-pink-400 to-purple-400 text-white text-xl">
                    {user?.name?.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-800">{user?.name}</h3>
                  <p className="text-gray-600">Nível {level}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                      <Trophy className="w-3 h-3 mr-1" />
                      {trophies} troféus
                    </Badge>
                    <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                      <Zap className="w-3 h-3 mr-1" />
                      {xp} XP
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Level Progress */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Progresso para Nível {level + 1}</span>
                  <span className="text-gray-600">{xpForNextLevel} XP restantes</span>
                </div>
                <Progress value={progressToNextLevel} className="h-2" />
              </div>
            </CardContent>
          </Card>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="stats">Estatísticas</TabsTrigger>
              <TabsTrigger value="achievements">Conquistas</TabsTrigger>
              <TabsTrigger value="family">Família</TabsTrigger>
            </TabsList>

            <TabsContent value="stats" className="space-y-4">
              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4">
                <Card className="bg-white/95 backdrop-blur-sm">
                  <CardContent className="p-4 text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Calendar className="w-6 h-6 text-orange-500" />
                    </div>
                    <div className="text-2xl font-bold text-gray-800">{streak}</div>
                    <div className="text-sm text-gray-600">dias seguidos</div>
                  </CardContent>
                </Card>

                <Card className="bg-white/95 backdrop-blur-sm">
                  <CardContent className="p-4 text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Target className="w-6 h-6 text-green-500" />
                    </div>
                    <div className="text-2xl font-bold text-gray-800">{unlockedAchievements.length}</div>
                    <div className="text-sm text-gray-600">conquistas</div>
                  </CardContent>
                </Card>
              </div>

              {/* Weekly Activity */}
              <Card className="bg-white/95 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-lg">Atividade Semanal</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-7 gap-2">
                    {weeklyStats.map((day, index) => (
                      <div key={index} className="text-center">
                        <div className="text-xs text-gray-600 mb-1">{day.day}</div>
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                            day.completed ? "bg-green-500 text-white" : "bg-gray-200 text-gray-400"
                          }`}
                        >
                          {day.completed ? "✓" : ""}
                        </div>
                        {day.xp > 0 && <div className="text-xs text-gray-500 mt-1">{day.xp} XP</div>}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Mascot Encouragement */}
              <div className="text-center">
                <Mascot
                  mood="encouraging"
                  size="small"
                  message={`Você está indo muito bem! Continue assim!`}
                  showMessage={true}
                />
              </div>
            </TabsContent>

            <TabsContent value="achievements" className="space-y-4">
              {/* Recent Achievements */}
              {recentAchievements.length > 0 && (
                <Card className="bg-white/95 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Trophy className="w-5 h-5 text-yellow-500" />
                      Conquistas Recentes
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {recentAchievements.map((achievement) => (
                      <div key={achievement.id} className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg">
                        <div className="text-2xl">{achievement.icon}</div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-800">{achievement.title}</h4>
                          <p className="text-sm text-gray-600">{achievement.description}</p>
                          {achievement.unlockedAt && (
                            <p className="text-xs text-gray-500 mt-1">
                              {achievement.unlockedAt.toLocaleDateString("pt-BR")}
                            </p>
                          )}
                        </div>
                        <div className="text-yellow-500">✨</div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}

              {/* Achievement Progress */}
              <Card className="bg-white/95 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-lg">Progresso Geral</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Conquistas Desbloqueadas</span>
                      <span>
                        {unlockedAchievements.length} de {achievements.length}
                      </span>
                    </div>
                    <Progress value={(unlockedAchievements.length / achievements.length) * 100} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              {/* Next Achievement */}
              {achievements.find((a) => !a.unlocked) && (
                <Card className="bg-white/95 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-lg">Próxima Conquista</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {(() => {
                      const nextAchievement = achievements.find((a) => !a.unlocked)
                      return nextAchievement ? (
                        <div className="flex items-center gap-3">
                          <div className="text-2xl grayscale opacity-50">{nextAchievement.icon}</div>
                          <div>
                            <h4 className="font-semibold text-gray-800">{nextAchievement.title}</h4>
                            <p className="text-sm text-gray-600">{nextAchievement.description}</p>
                          </div>
                        </div>
                      ) : null
                    })()}
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="family" className="space-y-4">
              {/* Child Info */}
              <Card className="bg-white/95 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-lg">Informações da Criança</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Nome:</span>
                    <span className="font-semibold">{user?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Nível:</span>
                    <span className="font-semibold">{level}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Dias de estudo:</span>
                    <span className="font-semibold">{streak} dias</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total de XP:</span>
                    <span className="font-semibold">{xp} pontos</span>
                  </div>
                </CardContent>
              </Card>

              {/* Parent/Guardian Info */}
              <Card className="bg-white/95 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    Responsável
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Nome:</span>
                    <span className="font-semibold">{parentInfo.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Relação:</span>
                    <span className="font-semibold">{parentInfo.relationship}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Email:</span>
                    <span className="font-semibold text-sm">{parentInfo.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Telefone:</span>
                    <span className="font-semibold">{parentInfo.phone}</span>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card className="bg-white/95 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-lg">Ações Rápidas</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Heart className="w-4 h-4 mr-2" />
                    Enviar Relatório para os Pais
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Settings className="w-4 h-4 mr-2" />
                    Configurações de Conta
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
