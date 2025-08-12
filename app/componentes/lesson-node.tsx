"use client"

import { CheckCircle, Lock, Play } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Lesson {
  id: number
  title: string
  icon: string
  completed: boolean
  current: boolean
}

interface LessonNodeProps {
  lesson: Lesson
  onClick: () => void
  isSelected: boolean
}

export function LessonNode({ lesson, onClick, isSelected }: LessonNodeProps) {
  const getNodeStyle = () => {
    if (lesson.completed) {
      return "bg-green-500 border-green-600 text-white"
    }
    if (lesson.current) {
      return "bg-yellow-400 border-yellow-500 text-yellow-900 animate-pulse"
    }
    return "bg-gray-300 border-gray-400 text-gray-600"
  }

  const getIcon = () => {
    if (lesson.completed) {
      return <CheckCircle className="w-6 h-6" />
    }
    if (lesson.current) {
      return <Play className="w-6 h-6" />
    }
    return <Lock className="w-6 h-6" />
  }

  const isClickable = lesson.completed || lesson.current

  return (
    <div className="flex flex-col items-center relative z-10">
      <Button
        onClick={isClickable ? onClick : undefined}
        disabled={!isClickable}
        className={`
          w-16 h-16 rounded-full border-4 transition-all duration-200 hover:scale-110
          ${getNodeStyle()}
          ${isSelected ? "ring-4 ring-blue-300" : ""}
          ${!isClickable ? "cursor-not-allowed" : "cursor-pointer"}
        `}
        variant="ghost"
      >
        <div className="flex flex-col items-center">
          <span className="text-2xl">{lesson.icon}</span>
          {getIcon()}
        </div>
      </Button>

      <div className="mt-2 text-center">
        <h3 className="font-bold text-green-800 text-sm">{lesson.title}</h3>
        {lesson.current && <p className="text-xs text-green-600 mt-1">Começar!</p>}
      </div>
    </div>
  )
}
