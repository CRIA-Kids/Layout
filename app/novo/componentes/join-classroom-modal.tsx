"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ArrowLeft, X } from "lucide-react"
import { useClassroom } from "@/contexts/classroom-context"
import { useToast } from "@/hooks/use-toast"

interface JoinClassroomModalProps {
  isOpen: boolean
  onClose: () => void
}

export function JoinClassroomModal({ isOpen, onClose }: JoinClassroomModalProps) {
  const [classroomCode, setClassroomCode] = useState("")
  const [isJoining, setIsJoining] = useState(false)
  const { joinClassroom } = useClassroom()
  const { toast } = useToast()

  const handleJoinClassroom = async () => {
    if (!classroomCode.trim()) {
      toast({
        title: "Código necessário",
        description: "Por favor, digite o código da sala.",
        variant: "destructive",
      })
      return
    }

    setIsJoining(true)
    try {
      const success = await joinClassroom(classroomCode.replace(/\s/g, ""))
      if (success) {
        toast({
          title: "Sucesso!",
          description: "Você entrou na sala de aula.",
        })
        onClose()
        setClassroomCode("")
      } else {
        toast({
          title: "Código inválido",
          description: "Verifique o código e tente novamente.",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível entrar na sala. Tente novamente.",
        variant: "destructive",
      })
    } finally {
      setIsJoining(false)
    }
  }

  const formatCode = (value: string) => {
    // Remove espaços e converte para maiúsculo
    const cleaned = value.replace(/\s/g, "").toUpperCase()
    // Adiciona espaços a cada 3 caracteres
    return cleaned.replace(/(.{3})/g, "$1 ").trim()
  }

  const handleCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCode(e.target.value)
    if (formatted.replace(/\s/g, "").length <= 9) {
      setClassroomCode(formatted)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-white">
        <DialogHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <Button variant="ghost" size="sm" onClick={onClose} className="h-8 w-8 p-0">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <DialogTitle className="text-lg font-semibold text-gray-900">Participar da aula</DialogTitle>
          <Button variant="ghost" size="sm" onClick={onClose} className="h-8 w-8 p-0">
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>

        <div className="space-y-6 px-2">
          <p className="text-gray-600 text-center">Digite o código compartilhado pelo professor</p>

          <div className="space-y-4">
            <Input
              value={classroomCode}
              onChange={handleCodeChange}
              placeholder="Como: 123 456 789"
              className="text-center text-lg font-mono tracking-wider h-12"
              maxLength={11} // 9 caracteres + 2 espaços
            />

            <Button
              onClick={handleJoinClassroom}
              disabled={isJoining || !classroomCode.trim()}
              className="w-full bg-green-500 hover:bg-green-600 text-white h-12 text-base font-medium"
            >
              {isJoining ? "Entrando..." : "Ir para minha aula"}
            </Button>
          </div>

          <div className="text-center pt-4">
            <p className="text-gray-500 text-sm mb-2">Não está conseguindo participar da aula?</p>
            <Button variant="link" onClick={onClose} className="text-blue-600 p-0 h-auto">
              Voltar
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
