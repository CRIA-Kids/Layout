"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  ArrowLeft,
  Users,
  TrendingUp,
  Trophy,
  BookOpen,
  Clock,
  Target,
  BarChart3,
  Download,
  Eye,
  Settings,
} from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import { useClassroom, type ClassroomStudent } from "@/contexts/classroom-context"
import { ClassroomManagement } from "@/components/classroom-management"

interface TeacherDashboardProps {
  onBack: () => void
}

// Mock data for students - this would come from the classroom context
const mockStudents: ClassroomStudent[] = [
  {
    id: "1",
    name: "Ana Silva",
    avatar: "/girl-student.png",
    level: 3,
    xp: 280,
    streak: 5,
    trophies: 4,
    lastActivity: new Date(Date.now() - 1000 * 60 * 60 * 2),
    completedLessons: 6,
    totalLessons: 10,
    joinedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 20),
  },
  {
    id: "2",
    name: "João Santos",
    avatar: "/boy-student.png",
    level: 2,
    xp: 150,
    streak: 3,
    trophies: 2,
    lastActivity: new Date(Date.now() - 1000 * 60 * 60 * 24),
    completedLessons: 3,
    totalLessons: 10,
    joinedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 18),
  },
  {
    id: "3",
    name: "Maria Costa",
    avatar: "/girl-student-2.png",
    level: 4,
    xp: 420,
    streak: 8,
    trophies: 6,
    lastActivity: new Date(Date.now() - 1000 * 60 * 30),
    completedLessons: 8,
    totalLessons: 10,
    joinedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 25),
  },
]

export function TeacherDashboard({ onBack }: TeacherDashboardProps) {
  const { user } = useAuth()
  const { classrooms, currentClassroom, setCurrentClassroom } = useClassroom()
  const [selectedStudent, setSelectedStudent] = useState<ClassroomStudent | null>(null)
  const [activeTab, setActiveTab] = useState("overview")
  const [timeFilter, setTimeFilter] = useState("week")
  const [showClassroomManagement, setShowClassroomManagement] = useState(false)
  const [students, setStudents] = useState<ClassroomStudent[]>(mockStudents)

  useEffect(() => {
    if (classrooms.length > 0 && !currentClassroom) {
      setCurrentClassroom(classrooms[0])
    }
  }, [classrooms, currentClassroom, setCurrentClassroom])

  const totalStudents = students.length
  const activeStudents = students.filter(
    (s) => new Date().getTime() - s.lastActivity.getTime() < 24 * 60 * 60 * 1000,
  ).length
  const averageProgress = Math.round(
    students.reduce((acc, s) => acc + (s.completedLessons / s.totalLessons) * 100, 0) / totalStudents,
  )
  const totalTrophies = students.reduce((acc, s) => acc + s.trophies, 0)

  const formatLastActivity = (date: Date) => {
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))

    if (diffInHours < 1) return "Agora mesmo"
    if (diffInHours < 24) return `${diffInHours}h atrás`
    const diffInDays = Math.floor(diffInHours / 24)
    return `${diffInDays}d atrás`
  }

  if (showClassroomManagement) {
    return <ClassroomManagement onBack={() => setShowClassroomManagement(false)} />
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-400 to-indigo-500">
      {/* Header */}
      <div className="bg-white/90 backdrop-blur-sm border-b border-blue-200 px-4 py-3">
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="text-center flex-1">
            <h2 className="font-bold text-blue-800">
              Dashboard {user?.type === "teacher" ? "do Professor" : "dos Pais"}
            </h2>
            <p className="text-sm text-blue-600">{user?.name}</p>
            {currentClassroom && (
              <div className="flex items-center justify-center gap-2 mt-1">
                <Select
                  value={currentClassroom.id}
                  onValueChange={(value) => {
                    const classroom = classrooms.find((c) => c.id === value)
                    setCurrentClassroom(classroom || null)
                  }}
                >
                  <SelectTrigger className="w-48 h-8 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {classrooms.map((classroom) => (
                      <SelectItem key={classroom.id} value={classroom.id}>
                        {classroom.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => setShowClassroomManagement(true)}>
              <Settings className="w-4 h-4 mr-2" />
              Salas
            </Button>
            <Button variant="outline" size="sm" className="bg-white/50">
              <Download className="w-4 h-4 mr-2" />
              Relatório
            </Button>
          </div>
        </div>
      </div>

      <main className="px-4 py-6">
        <div className="max-w-6xl mx-auto">
          {!selectedStudent ? (
            // Overview Dashboard
            <div className="space-y-6">
              {/* Current Classroom Info */}
              {currentClassroom && (
                <Card className="bg-white/95 backdrop-blur-sm">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-lg">{currentClassroom.name}</h3>
                        <p className="text-sm text-gray-600">{currentClassroom.description}</p>
                        <p className="text-xs text-gray-500 mt-1">Código: {currentClassroom.code}</p>
                      </div>
                      <Badge variant="default">
                        {currentClassroom.studentCount} aluno{currentClassroom.studentCount !== 1 ? "s" : ""}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card className="bg-white/95 backdrop-blur-sm">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <Users className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Total de Alunos</p>
                        <p className="text-2xl font-bold text-gray-800">{totalStudents}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white/95 backdrop-blur-sm">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <TrendingUp className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Ativos Hoje</p>
                        <p className="text-2xl font-bold text-gray-800">{activeStudents}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white/95 backdrop-blur-sm">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-purple-100 rounded-lg">
                        <Target className="w-6 h-6 text-purple-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Progresso Médio</p>
                        <p className="text-2xl font-bold text-gray-800">{averageProgress}%</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white/95 backdrop-blur-sm">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-yellow-100 rounded-lg">
                        <Trophy className="w-6 h-6 text-yellow-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Total Troféus</p>
                        <p className="text-2xl font-bold text-gray-800">{totalTrophies}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Students List */}
              <Card className="bg-white/95 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Users className="w-5 h-5" />
                      Alunos
                    </CardTitle>
                    <Select value={timeFilter} onValueChange={setTimeFilter}>
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="week">Esta semana</SelectItem>
                        <SelectItem value="month">Este mês</SelectItem>
                        <SelectItem value="all">Todo período</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {students.map((student) => (
                      <div
                        key={student.id}
                        className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                        onClick={() => setSelectedStudent(student)}
                      >
                        <Avatar className="w-12 h-12">
                          <AvatarImage src={student.avatar || "/placeholder.svg"} />
                          <AvatarFallback className="bg-gradient-to-r from-blue-400 to-purple-400 text-white">
                            {student.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>

                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-gray-800">{student.name}</h3>
                            <Badge variant="secondary" className="text-xs">
                              Nível {student.level}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-gray-600">
                            <span className="flex items-center gap-1">
                              <BookOpen className="w-3 h-3" />
                              {student.completedLessons}/{student.totalLessons} lições
                            </span>
                            <span className="flex items-center gap-1">
                              <Trophy className="w-3 h-3" />
                              {student.trophies} troféus
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {formatLastActivity(student.lastActivity)}
                            </span>
                          </div>
                        </div>

                        <div className="text-right">
                          <div className="text-sm text-gray-600 mb-1">Progresso</div>
                          <div className="w-24">
                            <Progress value={(student.completedLessons / student.totalLessons) * 100} className="h-2" />
                          </div>
                        </div>

                        <Button variant="ghost" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : (
            // Individual Student View
            <div className="space-y-6">
              {/* Student Header */}
              <Card className="bg-white/95 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <Button variant="ghost" onClick={() => setSelectedStudent(null)}>
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Voltar para lista
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Relatório Individual
                    </Button>
                  </div>

                  <div className="flex items-center gap-6">
                    <Avatar className="w-20 h-20">
                      <AvatarImage src={selectedStudent.avatar || "/placeholder.svg"} />
                      <AvatarFallback className="bg-gradient-to-r from-blue-400 to-purple-400 text-white text-2xl">
                        {selectedStudent.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>

                    <div className="flex-1">
                      <h2 className="text-2xl font-bold text-gray-800 mb-2">{selectedStudent.name}</h2>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div>
                          <p className="text-sm text-gray-600">Nível</p>
                          <p className="text-lg font-semibold">{selectedStudent.level}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">XP Total</p>
                          <p className="text-lg font-semibold">{selectedStudent.xp}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Sequência</p>
                          <p className="text-lg font-semibold">{selectedStudent.streak} dias</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Troféus</p>
                          <p className="text-lg font-semibold">{selectedStudent.trophies}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Student Details Tabs */}
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="overview">Visão Geral</TabsTrigger>
                  <TabsTrigger value="progress">Progresso</TabsTrigger>
                  <TabsTrigger value="achievements">Conquistas</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Weekly Progress */}
                    <Card className="bg-white/95 backdrop-blur-sm">
                      <CardHeader>
                        <CardTitle className="text-lg">Atividade Semanal</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-7 gap-2">
                          {selectedStudent.weeklyProgress.map((day, index) => (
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

                    {/* Lesson Progress */}
                    <Card className="bg-white/95 backdrop-blur-sm">
                      <CardHeader>
                        <CardTitle className="text-lg">Progresso das Lições</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex justify-between text-sm">
                            <span>Lições Completadas</span>
                            <span>
                              {selectedStudent.completedLessons} de {selectedStudent.totalLessons}
                            </span>
                          </div>
                          <Progress
                            value={(selectedStudent.completedLessons / selectedStudent.totalLessons) * 100}
                            className="h-3"
                          />
                          <div className="text-center">
                            <p className="text-2xl font-bold text-green-600">
                              {Math.round((selectedStudent.completedLessons / selectedStudent.totalLessons) * 100)}%
                            </p>
                            <p className="text-sm text-gray-600">Concluído</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="progress" className="space-y-4">
                  <Card className="bg-white/95 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <BarChart3 className="w-5 h-5" />
                        Análise Detalhada
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-6">
                        <div>
                          <h4 className="font-semibold mb-2">Última Atividade</h4>
                          <p className="text-gray-600">{formatLastActivity(selectedStudent.lastActivity)}</p>
                        </div>

                        <div>
                          <h4 className="font-semibold mb-2">Tempo Médio por Lição</h4>
                          <p className="text-gray-600">8 minutos</p>
                        </div>

                        <div>
                          <h4 className="font-semibold mb-2">Taxa de Acerto</h4>
                          <div className="flex items-center gap-2">
                            <Progress value={85} className="flex-1 h-2" />
                            <span className="text-sm font-semibold">85%</span>
                          </div>
                        </div>

                        <div>
                          <h4 className="font-semibold mb-2">Áreas de Melhoria</h4>
                          <div className="space-y-2">
                            <Badge variant="outline" className="mr-2">
                              Formação de Sílabas
                            </Badge>
                            <Badge variant="outline" className="mr-2">
                              Leitura de Palavras
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="achievements" className="space-y-4">
                  <Card className="bg-white/95 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Trophy className="w-5 h-5" />
                        Conquistas Recentes
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {selectedStudent.recentAchievements.map((achievement, index) => (
                          <div key={index} className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg">
                            <div className="text-2xl">{achievement.icon}</div>
                            <div className="flex-1">
                              <h4 className="font-semibold">{achievement.title}</h4>
                              <p className="text-sm text-gray-600">{achievement.date.toLocaleDateString("pt-BR")}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
