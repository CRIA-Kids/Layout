"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Home,
  Users,
  FolderOpen,
  Bookmark,
  GraduationCap,
  Trophy,
  Plus,
  Settings,
  Bell,
  LogOut,
  ChevronRight,
  BookOpen,
} from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import { useClassroom } from "@/contexts/classroom-context"
import { JoinClassroomModal } from "./join-classroom-modal"
import { CreateClassroom } from "./teacher-sections/create-classroom"
import { MyProjects } from "./teacher-sections/my-projects"
import { SettingsSection } from "./teacher-sections/settings"

interface TeacherInterfaceProps {
  onNavigate: (section: string) => void
}

export function TeacherInterface({ onNavigate }: TeacherInterfaceProps) {
  const { user, logout } = useAuth()
  const { classrooms } = useClassroom()
  const [showJoinModal, setShowJoinModal] = useState(false)
  const [activeSection, setActiveSection] = useState("classes")
  const [currentSection, setCurrentSection] = useState("classes")

  const myClassrooms = classrooms.filter((c) => c.teacherId === user?.id)
  const joinedClassrooms = classrooms.filter((c) => c.teacherId !== user?.id)

  const menuItems = [
    { id: "home", label: "Início", icon: Home },
    { id: "classes", label: "Classes", icon: Users, active: true },
    { id: "projects", label: "Projetos", icon: FolderOpen },
    { id: "collections", label: "Coleções", icon: Bookmark },
    { id: "tutorials", label: "Tutoriais", icon: GraduationCap },
    { id: "challenges", label: "Desafios", icon: Trophy },
  ]

  const profileMenuItems = [
    { id: "profile", label: user?.name || "Professor", icon: null },
    { id: "new-project", label: "Novo projeto", icon: Plus },
    { id: "my-projects", label: "Meus projetos", icon: FolderOpen },
    { id: "notifications", label: "Notificações", icon: Bell },
    { id: "settings", label: "Configurações", icon: Settings },
    { id: "my-classes", label: "Minhas aulas", icon: BookOpen },
    { id: "logout", label: "Sair", icon: LogOut },
  ]

  const handleMenuClick = (itemId: string) => {
    if (itemId === "logout") {
      logout()
      return
    }
    setActiveSection(itemId)
    setCurrentSection(itemId)
    onNavigate(itemId)
  }

  const handleSectionNavigation = (section: string) => {
    setCurrentSection(section)
  }

  const renderCurrentSection = () => {
    switch (currentSection) {
      case "create-classroom":
        return <CreateClassroom onBack={() => setCurrentSection("classes")} />
      case "my-projects":
        return <MyProjects onBack={() => setCurrentSection("classes")} />
      case "settings":
        return <SettingsSection onBack={() => setCurrentSection("classes")} />
      case "new-project":
        return <MyProjects onBack={() => setCurrentSection("classes")} />
      default:
        return (
          <main className="flex-1 p-6">
            <div className="space-y-6">
              {/* My Classes */}
              {myClassrooms.length > 0 && (
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Minhas Classes</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {myClassrooms.map((classroom) => (
                      <Card key={classroom.id} className="hover:shadow-md transition-shadow cursor-pointer">
                        <CardHeader className="pb-3">
                          <div className="flex items-start justify-between">
                            <div>
                              <CardTitle className="text-base font-semibold text-blue-600">{classroom.name}</CardTitle>
                              <p className="text-sm text-gray-600 mt-1">Professor: {classroom.teacherName}</p>
                            </div>
                            <ChevronRight className="h-5 w-5 text-gray-400" />
                          </div>
                        </CardHeader>
                        <CardContent className="pt-0">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <Users className="h-4 w-4 text-gray-500" />
                              <span className="text-sm text-gray-600">{classroom.studentCount} alunos</span>
                            </div>
                            <Badge variant="secondary" className="text-xs">
                              Código: {classroom.code}
                            </Badge>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {/* Joined Classes */}
              {joinedClassrooms.length > 0 && (
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Classes Participando</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {joinedClassrooms.map((classroom) => (
                      <Card key={classroom.id} className="hover:shadow-md transition-shadow cursor-pointer">
                        <CardHeader className="pb-3">
                          <div className="flex items-start justify-between">
                            <div>
                              <CardTitle className="text-base font-semibold text-green-600">{classroom.name}</CardTitle>
                              <p className="text-sm text-gray-600 mt-1">Professor: {classroom.teacherName}</p>
                            </div>
                            <ChevronRight className="h-5 w-5 text-gray-400" />
                          </div>
                        </CardHeader>
                        <CardContent className="pt-0">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <Users className="h-4 w-4 text-gray-500" />
                              <span className="text-sm text-gray-600">{classroom.studentCount} participantes</span>
                            </div>
                            <Badge variant="outline" className="text-xs">
                              Participando
                            </Badge>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {/* Empty State */}
              {myClassrooms.length === 0 && joinedClassrooms.length === 0 && (
                <div className="text-center py-12">
                  <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Nenhuma aula encontrada</h3>
                  <p className="text-gray-600 mb-6">Crie uma nova aula ou entre em uma aula existente para começar.</p>
                  <div className="flex justify-center space-x-4">
                    <Button onClick={() => onNavigate("create-classroom")}>
                      <Plus className="h-4 w-4 mr-2" />
                      Criar Aula
                    </Button>
                    <Button variant="outline" onClick={() => setShowJoinModal(true)}>
                      Entrar em Aula
                    </Button>
                  </div>
                </div>
              )}

              {/* Quick Actions */}
              <div className="border-t border-gray-200 pt-6">
                <p className="text-sm text-gray-600 text-center">
                  <button onClick={() => onNavigate("request-access")} className="text-blue-600 hover:underline">
                    Solicite seus projetos de outra conta ou outra aula
                  </button>
                </p>
              </div>
            </div>
          </main>
        )
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
        {/* Profile Section */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center space-x-3 mb-4">
            <Avatar className="h-12 w-12 bg-blue-500">
              <AvatarFallback className="text-white font-semibold">{user?.name?.charAt(0) || "P"}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold text-gray-900">{user?.name}</p>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center">
                  <div className="w-4 h-4 bg-gray-400 rounded"></div>
                </div>
                <div className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center">
                  <div className="w-4 h-4 bg-gray-400 rounded"></div>
                </div>
                <div className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center">
                  <div className="w-4 h-4 bg-gray-400 rounded"></div>
                </div>
              </div>
            </div>
          </div>
          <Button variant="outline" size="sm" className="w-full text-xs bg-transparent">
            Visualizar selos
          </Button>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 p-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleMenuClick(item.id)}
              className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                activeSection === item.id
                  ? "bg-blue-50 text-blue-700 border border-blue-200"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              <item.icon className="h-5 w-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Profile Menu */}
        <div className="border-t border-gray-200 p-2">
          {profileMenuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleMenuClick(item.id)}
              className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left text-gray-700 hover:bg-gray-50 transition-colors"
            >
              {item.icon ? <item.icon className="h-5 w-5" /> : <div className="h-5 w-5" />}
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        {currentSection === "classes" && (
          <header className="bg-white border-b border-gray-200 px-6 py-4">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold text-gray-900">Suas aulas</h1>
              <Button onClick={() => setShowJoinModal(true)} className="bg-blue-600 hover:bg-blue-700">
                Entrar em uma aula
              </Button>
            </div>
          </header>
        )}

        {renderCurrentSection()}
      </div>

      {/* Join Classroom Modal */}
      <JoinClassroomModal isOpen={showJoinModal} onClose={() => setShowJoinModal(false)} />
    </div>
  )
}
