"use client"

import { useState } from "react"
import { LessonNode } from "@/components/lesson-node"
import { ActivityScreen } from "@/components/activity-screen"
import { Mascot } from "@/components/mascot"
import { FloatingElements } from "@/components/floating-elements"

const lessons = [
  { id: 1, title: "Vogais", icon: "🅰️", completed: true, current: false },
  { id: 2, title: "Consoantes", icon: "🅱️", completed: true, current: false },
  { id: 3, title: "Sílabas", icon: "📝", completed: false, current: true },
  { id: 4, title: "Palavras", icon: "📖", completed: false, current: false },
  { id: 5, title: "Frases", icon: "💬", completed: false, current: false },
  { id: 6, title: "Histórias", icon: "📚", completed: false, current: false },
]

interface LearningPathProps {
  onAchievementUnlocked?: (achievement: { title: string; description: string; icon: string }) => void
}

export function LearningPath({ onAchievementUnlocked }: LearningPathProps) {
  const [selectedLesson, setSelectedLesson] = useState<number | null>(null)
  const [lessonData, setLessonData] = useState(lessons)

  const handleLessonComplete = (lessonId: number) => {
    setLessonData((prev) =>
      prev.map((lesson, index) => {
        if (lesson.id === lessonId) {
          return { ...lesson, completed: true, current: false }
        }
        if (lesson.id === lessonId + 1) {
          return { ...lesson, current: true }
        }
        return lesson
      }),
    )
    setSelectedLesson(null)
  }

  if (selectedLesson) {
    const lesson = lessonData.find((l) => l.id === selectedLesson)
    if (lesson) {
      return (
        <ActivityScreen
          lessonId={selectedLesson}
          lessonTitle={lesson.title}
          onBack={() => setSelectedLesson(null)}
          onComplete={() => handleLessonComplete(selectedLesson)}
        />
      )
    }
  }

  const currentLesson = lessonData.find((l) => l.current)
  const completedLessons = lessonData.filter((l) => l.completed).length

  return (
    <div className="max-w-md mx-auto relative">
      <FloatingElements />

      <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg card-hover relative z-10">
        {/* Added mascot with encouraging message */}
        <div className="text-center mb-6">
          <Mascot
            mood="encouraging"
            size="medium"
            message={
              currentLesson ? `Vamos aprender ${currentLesson.title.toLowerCase()}!` : "Parabéns! Você completou tudo!"
            }
            showMessage={true}
          />
        </div>

        <h1 className="text-2xl font-bold text-center text-green-800 mb-2">Caminho da Alfabetização</h1>
        <p className="text-center text-green-600 mb-6">
          {completedLessons} de {lessonData.length} lições completas
        </p>

        <div className="space-y-8">
          {lessonData.map((lesson, index) => (
            <div key={lesson.id} className="relative">
              {/* Connecting line */}
              {index < lessonData.length - 1 && (
                <div className="absolute left-1/2 top-16 w-1 h-8 bg-gradient-to-b from-green-300 to-green-400 transform -translate-x-1/2 z-0" />
              )}

              <LessonNode
                lesson={lesson}
                onClick={() => setSelectedLesson(lesson.id)}
                isSelected={selectedLesson === lesson.id}
              />
            </div>
          ))}
        </div>

        {/* Added progress celebration */}
        {completedLessons === lessonData.length && (
          <div className="mt-8 text-center">
            <div className="text-4xl mb-2">🎉</div>
            <h3 className="text-xl font-bold text-green-800">Parabéns!</h3>
            <p className="text-green-600">Você completou todas as lições!</p>
          </div>
        )}
      </div>
    </div>
  )
}
