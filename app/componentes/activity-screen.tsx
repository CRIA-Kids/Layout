"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import { LetterIdentificationActivity } from "@/components/activities/letter-identification"
import { SyllableFormationActivity } from "@/components/activities/syllable-formation"
import { WordCompletionActivity } from "@/components/activities/word-completion"
import { Mascot } from "@/components/mascot"
import { CelebrationAnimation } from "@/components/celebration-animation"

interface ActivityScreenProps {
  lessonId: number
  lessonTitle: string
  onBack: () => void
  onComplete: () => void
}

const activityTypes = {
  1: LetterIdentificationActivity,
  2: LetterIdentificationActivity,
  3: SyllableFormationActivity,
  4: WordCompletionActivity,
  5: WordCompletionActivity,
  6: WordCompletionActivity,
}

export function ActivityScreen({ lessonId, lessonTitle, onBack, onComplete }: ActivityScreenProps) {
  const [currentActivity, setCurrentActivity] = useState(0)
  const [score, setScore] = useState(0)
  const [hearts, setHearts] = useState(5)
  const [showCelebration, setShowCelebration] = useState(false)
  const [mascotMood, setMascotMood] = useState<"happy" | "excited" | "encouraging" | "celebrating">("encouraging")

  const ActivityComponent = activityTypes[lessonId as keyof typeof activityTypes] || LetterIdentificationActivity

  const handleCorrectAnswer = () => {
    setScore(score + 10)
    setMascotMood("excited")

    setTimeout(() => setMascotMood("encouraging"), 1500)

    if (currentActivity < 4) {
      setCurrentActivity(currentActivity + 1)
    } else {
      // Completed all activities
      setMascotMood("celebrating")
      setShowCelebration(true)
      setTimeout(() => {
        onComplete()
      }, 3000)
    }
  }

  const handleWrongAnswer = () => {
    setHearts(Math.max(0, hearts - 1))
    if (hearts <= 1) {
      setCurrentActivity(0)
      setHearts(5)
      setScore(0)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-400 to-blue-500 relative">
      <CelebrationAnimation show={showCelebration} onComplete={() => setShowCelebration(false)} />

      {/* Header */}
      <div className="bg-white/90 backdrop-blur-sm border-b border-blue-200 px-4 py-3">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>

          <div className="text-center">
            <h2 className="font-bold text-blue-800">{lessonTitle}</h2>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-sm text-blue-600">Atividade {currentActivity + 1}/5</span>
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div
                    key={i}
                    className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                      i <= currentActivity ? "bg-green-500" : "bg-gray-300"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              {Array.from({ length: hearts }).map((_, i) => (
                <div key={i} className="w-4 h-4 bg-red-500 rounded-full animate-pulse" />
              ))}
            </div>
            <span className="text-sm font-bold text-blue-700">{score}</span>
          </div>
        </div>
      </div>

      {/* Mascot */}
      <div className="flex justify-center pt-4 pb-2">
        <Mascot
          mood={mascotMood}
          size="small"
          message={
            mascotMood === "excited" ? "Muito bem!" : mascotMood === "celebrating" ? "Parabéns!" : "Você consegue!"
          }
          showMessage={mascotMood !== "encouraging"}
        />
      </div>

      {/* Activity Content */}
      <main className="flex-1 px-4 py-2">
        <ActivityComponent
          activityNumber={currentActivity}
          onCorrect={handleCorrectAnswer}
          onWrong={handleWrongAnswer}
          lessonId={lessonId}
        />
      </main>
    </div>
  )
}
