"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { BookOpen, Users, GraduationCap } from "lucide-react"

interface WelcomeScreenProps {
  onGetStarted: () => void
}

export function WelcomeScreen({ onGetStarted }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-400 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      <div className="max-w-md w-full space-y-8 text-center">
        {/* Logo e Mascote */}
        <div className="space-y-4">
          <div className="w-24 h-24 mx-auto bg-white rounded-full flex items-center justify-center shadow-lg">
            <div className="text-4xl">🦉</div>
          </div>
          <h1 className="text-4xl font-bold text-white">ABC Kids</h1>
          <p className="text-xl text-white/90">Aprender a ler nunca foi tão divertido!</p>
        </div>

        {/* Recursos */}
        <div className="space-y-4">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-4 flex items-center space-x-3">
              <BookOpen className="w-8 h-8 text-white" />
              <div className="text-left">
                <h3 className="font-semibold text-white">Atividades Interativas</h3>
                <p className="text-sm text-white/80">Jogos educativos para alfabetização</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-4 flex items-center space-x-3">
              <Users className="w-8 h-8 text-white" />
              <div className="text-left">
                <h3 className="font-semibold text-white">Para Toda Família</h3>
                <p className="text-sm text-white/80">Pais e professores podem acompanhar</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-4 flex items-center space-x-3">
              <GraduationCap className="w-8 h-8 text-white" />
              <div className="text-left">
                <h3 className="font-semibold text-white">Progresso Personalizado</h3>
                <p className="text-sm text-white/80">Cada criança no seu ritmo</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Button
          onClick={onGetStarted}
          className="w-full bg-white text-purple-600 hover:bg-gray-100 font-semibold py-3 text-lg rounded-full shadow-lg"
        >
          Começar Aventura
        </Button>
      </div>
    </div>
  )
}
