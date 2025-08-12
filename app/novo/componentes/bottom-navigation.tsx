"use client"

import { Home, Book, Trophy, User } from "lucide-react"
import { Button } from "@/components/ui/button"

interface BottomNavigationProps {
  currentScreen: string
  onNavigate: (screen: string) => void
}

export function BottomNavigation({ currentScreen, onNavigate }: BottomNavigationProps) {
  return (
    <nav className="bg-white border-t border-green-200 px-4 py-2">
      <div className="flex items-center justify-around max-w-md mx-auto">
        <Button
          variant="ghost"
          size="sm"
          className={`flex flex-col items-center gap-1 ${
            currentScreen === "home" ? "text-green-600" : "text-gray-500"
          }`}
          onClick={() => onNavigate("home")}
        >
          <Home className="w-5 h-5" />
          <span className="text-xs">Início</span>
        </Button>

        <Button
          variant="ghost"
          size="sm"
          className={`flex flex-col items-center gap-1 ${
            currentScreen === "lessons" ? "text-green-600" : "text-gray-500"
          }`}
          onClick={() => onNavigate("lessons")}
        >
          <Book className="w-5 h-5" />
          <span className="text-xs">Lições</span>
        </Button>

        <Button
          variant="ghost"
          size="sm"
          className={`flex flex-col items-center gap-1 ${
            currentScreen === "achievements" ? "text-green-600" : "text-gray-500"
          }`}
          onClick={() => onNavigate("achievements")}
        >
          <Trophy className="w-5 h-5" />
          <span className="text-xs">Conquistas</span>
        </Button>

        <Button
          variant="ghost"
          size="sm"
          className={`flex flex-col items-center gap-1 ${
            currentScreen === "profile" ? "text-green-600" : "text-gray-500"
          }`}
          onClick={() => onNavigate("profile")}
        >
          <User className="w-5 h-5" />
          <span className="text-xs">Perfil</span>
        </Button>
      </div>
    </nav>
  )
}
