"use client"

import { Heart, Flame, Trophy, Star } from "lucide-react"
import { useProgress } from "@/contexts/progress-context"

export function Header() {
  const { xp, streak, hearts, trophies } = useProgress()

  return (
    <header className="bg-white/90 backdrop-blur-sm border-b border-green-200 px-4 py-3">
      <div className="flex items-center justify-between max-w-md mx-auto">
        <div className="flex items-center gap-1 bg-orange-100 px-3 py-1 rounded-full">
          <Flame className="w-4 h-4 text-orange-500" />
          <span className="text-sm font-bold text-orange-700">{streak}</span>
        </div>

        <div className="flex items-center gap-1 bg-blue-100 px-3 py-1 rounded-full">
          <Star className="w-4 h-4 text-blue-500" />
          <span className="text-sm font-bold text-blue-700">{xp}</span>
        </div>

        <div className="flex items-center gap-1 bg-red-100 px-3 py-1 rounded-full">
          <Heart className="w-4 h-4 text-red-500 fill-red-500" />
          <span className="text-sm font-bold text-red-700">{hearts}</span>
        </div>

        <div className="flex items-center gap-1 bg-yellow-100 px-3 py-1 rounded-full">
          <Trophy className="w-4 h-4 text-yellow-600" />
          <span className="text-sm font-bold text-yellow-700">{trophies}</span>
        </div>
      </div>
    </header>
  )
}
