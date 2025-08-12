"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { ArrowLeft, Plus, Users, Copy, Trash2, Settings, UserPlus, Calendar, BookOpen, CheckCircle } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import { useClassroom } from "@/contexts/classroom-context"
import { useToast } from "@/hooks/use-toast"

interface ClassroomManagementProps {
  onBack: () => void
}

export function ClassroomManagement({ onBack }: ClassroomManagementProps) {
  const { user } = useAuth()
  const { classrooms, createClassroom, deleteClassroom, joinClassroom } = useClassroom()
  const { toast } = useToast()
  const [activeTab, setActiveTab] = useState("my-classrooms")
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [showJoinDialog, setShowJoinDialog] = useState(false)

  // Create classroom form
  const [newClassroomName, setNewClassroomName] = useState("")
  const [newClassroomDescription, setNewClassroomDescription] = useState("")
  const [isCreating, setIsCreating] = useState(false)

  // Join classroom form
  const [joinCode, setJoinCode] = useState("")
  const [isJoining, setIsJoining] = useState(false)

  const handleCreateClassroom = async () => {
    if (!newClassroomName.trim()) return

    setIsCreating(true)
    try {
      const classroom = await createClassroom(newClassroomName, newClassroomDescription)
      toast({
        title: "Sala criada com sucesso!",
        description: `Código da sala: ${classroom.code}`,
      })
      setShowCreateDialog(false)
      setNewClassroomName("")
      setNewClassroomDescription("")
    } catch (error) {
      toast({
        title: "Erro ao criar sala",
        description: "Tente novamente mais tarde.",
        variant: "destructive",
      })
    } finally {
      setIsCreating(false)
    }
  }

  const handleJoinClassroom = async () => {
    if (!joinCode.trim()) return

    setIsJoining(true)
    try {
      const success = await joinClassroom(joinCode)
      if (success) {
        toast({
          title: "Entrou na sala com sucesso!",
          description: "Você agora faz parte desta turma.",
        })
        setShowJoinDialog(false)
        setJoinCode("")
      } else {
        toast({
          title: "Código inválido",
          description: "Verifique o código e tente novamente.",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Erro ao entrar na sala",
        description: "Tente novamente mais tarde.",
        variant: "destructive",
      })
    } finally {
      setIsJoining(false)
    }
  }

  const copyClassroomCode = (code: string) => {
    navigator.clipboard.writeText(code)
    toast({
      title: "Código copiado!",
      description: "O código da sala foi copiado para a área de transferência.",
    })
  }

  const handleDeleteClassroom = async (classroomId: string) => {
    if (confirm("Tem certeza que deseja excluir esta sala? Esta ação não pode ser desfeita.")) {
      try {
        await deleteClassroom(classroomId)
        toast({
          title: "Sala excluída",
          description: "A sala foi excluída com sucesso.",
        })
      } catch (error) {
        toast({
          title: "Erro ao excluir sala",
          description: "Tente novamente mais tarde.",
          variant: "destructive",
        })
      }
    }
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    })
  }

  const myClassrooms = classrooms.filter((c) => c.teacherId === user?.id)
  const joinedClassrooms = classrooms.filter((c) => c.teacherId !== user?.id)

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-400 to-blue-500">
      {/* Header */}
      <div className="bg-white/90 backdrop-blur-sm border-b border-green-200 px-4 py-3">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="text-center">
            <h2 className="font-bold text-green-800">Gerenciar Salas de Aula</h2>
            <p className="text-sm text-green-600">{user?.name}</p>
          </div>
          <div className="flex gap-2">
            {user?.type === "teacher" && (
              <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
                <DialogTrigger asChild>
                  <Button size="sm" className="bg-green-600 hover:bg-green-700">
                    <Plus className="w-4 h-4 mr-2" />
                    Criar Sala
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Criar Nova Sala de Aula</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="classroom-name">Nome da Sala</Label>
                      <Input
                        id="classroom-name"
                        value={newClassroomName}
                        onChange={(e) => setNewClassroomName(e.target.value)}
                        placeholder="Ex: Turma do 1º Ano A"
                      />
                    </div>
                    <div>
                      <Label htmlFor="classroom-description">Descrição</Label>
                      <Textarea
                        id="classroom-description"
                        value={newClassroomDescription}
                        onChange={(e) => setNewClassroomDescription(e.target.value)}
                        placeholder="Descreva o objetivo desta turma..."
                        rows={3}
                      />
                    </div>
                    <Button onClick={handleCreateClassroom} disabled={isCreating} className="w-full">
                      {isCreating ? "Criando..." : "Criar Sala"}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            )}

            <Dialog open={showJoinDialog} onOpenChange={setShowJoinDialog}>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm" className="bg-white/50">
                  <UserPlus className="w-4 h-4 mr-2" />
                  Entrar em Sala
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Entrar em Sala de Aula</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="join-code">Código da Sala</Label>
                    <Input
                      id="join-code"
                      value={joinCode}
                      onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                      placeholder="Digite o código da sala"
                      maxLength={6}
                    />
                  </div>
                  <Button onClick={handleJoinClassroom} disabled={isJoining} className="w-full">
                    {isJoining ? "Entrando..." : "Entrar na Sala"}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>

      <main className="px-4 py-6">
        <div className="max-w-4xl mx-auto">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="my-classrooms">
                {user?.type === "teacher" ? "Minhas Salas" : "Salas dos Filhos"}
              </TabsTrigger>
              <TabsTrigger value="joined-classrooms">Salas Participando</TabsTrigger>
            </TabsList>

            <TabsContent value="my-classrooms" className="space-y-4">
              {myClassrooms.length === 0 ? (
                <Card className="bg-white/95 backdrop-blur-sm">
                  <CardContent className="p-8 text-center">
                    <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">
                      {user?.type === "teacher" ? "Nenhuma sala criada" : "Nenhum filho cadastrado"}
                    </h3>
                    <p className="text-gray-500 mb-4">
                      {user?.type === "teacher"
                        ? "Crie sua primeira sala de aula para começar a gerenciar seus alunos."
                        : "Adicione seus filhos para acompanhar o progresso deles."}
                    </p>
                    {user?.type === "teacher" && (
                      <Button onClick={() => setShowCreateDialog(true)}>
                        <Plus className="w-4 h-4 mr-2" />
                        Criar Primeira Sala
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {myClassrooms.map((classroom) => (
                    <Card key={classroom.id} className="bg-white/95 backdrop-blur-sm hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="text-lg">{classroom.name}</CardTitle>
                            <p className="text-sm text-gray-600 mt-1">{classroom.description}</p>
                          </div>
                          <Badge variant={classroom.isActive ? "default" : "secondary"}>
                            {classroom.isActive ? "Ativa" : "Inativa"}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Código da Sala:</span>
                            <div className="flex items-center gap-2">
                              <code className="bg-gray-100 px-2 py-1 rounded text-sm font-mono">{classroom.code}</code>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => copyClassroomCode(classroom.code)}
                                className="h-6 w-6 p-0"
                              >
                                <Copy className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>

                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Alunos:</span>
                            <div className="flex items-center gap-1">
                              <Users className="w-4 h-4 text-gray-500" />
                              <span className="text-sm font-semibold">{classroom.studentCount}</span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Criada em:</span>
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4 text-gray-500" />
                              <span className="text-sm">{formatDate(classroom.createdAt)}</span>
                            </div>
                          </div>

                          <div className="flex gap-2 pt-2">
                            <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                              <Settings className="w-4 h-4 mr-2" />
                              Gerenciar
                            </Button>
                            {user?.type === "teacher" && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleDeleteClassroom(classroom.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="joined-classrooms" className="space-y-4">
              {joinedClassrooms.length === 0 ? (
                <Card className="bg-white/95 backdrop-blur-sm">
                  <CardContent className="p-8 text-center">
                    <UserPlus className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">Nenhuma sala encontrada</h3>
                    <p className="text-gray-500 mb-4">Use um código de sala para participar de uma turma existente.</p>
                    <Button onClick={() => setShowJoinDialog(true)}>
                      <UserPlus className="w-4 h-4 mr-2" />
                      Entrar em Sala
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {joinedClassrooms.map((classroom) => (
                    <Card key={classroom.id} className="bg-white/95 backdrop-blur-sm hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="text-lg">{classroom.name}</CardTitle>
                            <p className="text-sm text-gray-600 mt-1">Prof. {classroom.teacherName}</p>
                          </div>
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <p className="text-sm text-gray-600">{classroom.description}</p>

                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Colegas:</span>
                            <div className="flex items-center gap-1">
                              <Users className="w-4 h-4 text-gray-500" />
                              <span className="text-sm font-semibold">{classroom.studentCount - 1}</span>
                            </div>
                          </div>

                          <Button variant="outline" size="sm" className="w-full bg-transparent">
                            Ver Progresso da Turma
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
