"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, BookOpen } from "lucide-react"
import { useClassroom } from "@/contexts/classroom-context"
import { useAuth } from "@/contexts/auth-context"

interface CreateClassroomProps {
  onBack: () => void
}

export function CreateClassroom({ onBack }: CreateClassroomProps) {
  const { user } = useAuth()
  const { createClassroom } = useClassroom()
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    subject: "",
    grade: "",
  })
  const [isCreating, setIsCreating] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name.trim()) return

    setIsCreating(true)
    try {
      await createClassroom({
        name: formData.name,
        description: formData.description,
        subject: formData.subject,
        grade: formData.grade,
        teacherId: user?.id || "",
        teacherName: user?.name || "",
      })

      // Reset form and go back
      setFormData({ name: "", description: "", subject: "", grade: "" })
      onBack()
    } catch (error) {
      console.error("Erro ao criar sala:", error)
    } finally {
      setIsCreating(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center space-x-4 mb-6">
        <Button variant="ghost" onClick={onBack} className="p-2">
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-2xl font-bold text-gray-900">Criar Nova Sala de Aula</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BookOpen className="h-5 w-5 text-blue-600" />
            <span>Informações da Sala</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Nome da Sala *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Ex: Alfabetização 1º Ano A"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="subject">Matéria</Label>
              <Input
                id="subject"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="Ex: Português, Alfabetização"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="grade">Série/Ano</Label>
              <Input
                id="grade"
                value={formData.grade}
                onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                placeholder="Ex: 1º Ano, Pré-escola"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Descrição</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Descreva os objetivos e atividades da sala..."
                rows={4}
              />
            </div>

            <div className="flex justify-end space-x-4">
              <Button type="button" variant="outline" onClick={onBack}>
                Cancelar
              </Button>
              <Button type="submit" disabled={isCreating || !formData.name.trim()}>
                {isCreating ? "Criando..." : "Criar Sala"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
