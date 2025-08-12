"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Heart, HeartCrack } from "lucide-react"
import { LetterIdentificationActivity } from "@/components/activities/letter-identification"
import { SyllableFormationActivity } from "@/components/activities/syllable-formation"
import { WordCompletionActivity } from "@/components/activities/word-completion"
import { RhymeMatchingActivity } from "@/components/activities/rhyme-matching"
import { SentenceBuildingActivity } from "@/components/activities/sentence-building"
import { ReadingComprehensionActivity } from "@/components/activities/reading-comprehension"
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
  5: RhymeMatchingActivity,
  6: SentenceBuildingActivity,
  7: ReadingComprehensionActivity,
}

export function ActivityScreen({ lessonId, lessonTitle, onBack, onComplete }: ActivityScreenProps) {
  const [currentActivity, setCurrentActivity] = useState(0)
  const [score, setScore] = useState(0)
  const [hearts, setHearts] = useState(5)
  const [showCelebration, setShowCelebration] = useState(false)
  const [mascotMood, setMascotMood] = useState<"happy" | "excited" | "encouraging" | "celebrating">("encouraging")
  const [heartLost, setHeartLost] = useState(false)
  const [showHeartAnimation, setShowHeartAnimation] = useState(false)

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
    setHeartLost(true)
    setShowHeartAnimation(true)

    setTimeout(() => {
      setHearts(Math.max(0, hearts - 1))
      setHeartLost(false)

      if (hearts <= 1) {
        // Game over - restart lesson
        setTimeout(() => {
          setCurrentActivity(0)
          setHearts(5)
          setScore(0)
          setMascotMood("encouraging")
        }, 1000)
      }
    }, 500)

    setTimeout(() => {
      setShowHeartAnimation(false)
    }, 1500)
  }

  useEffect(() => {
    if (hearts <= 2 && hearts > 0) {
      setMascotMood("encouraging")
    }
  }, [hearts])

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-400 to-blue-500 relative">
      <CelebrationAnimation show={showCelebration} onComplete={() => setShowCelebration(false)} />

      {showHeartAnimation && (
        <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
          <div className="animate-bounce">
            <HeartCrack className="w-16 h-16 text-red-500" />
          </div>
        </div>
      )}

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
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="relative">
                  {i < hearts ? (
                    <Heart
                      className={`w-5 h-5 text-red-500 fill-red-500 transition-all duration-300 ${
                        heartLost && i === hearts - 1 ? "animate-pulse scale-125" : ""
                      }`}
                    />
                  ) : (
                    <Heart className="w-5 h-5 text-gray-300" />
                  )}
                </div>
              ))}
            </div>
            <span className="text-sm font-bold text-blue-700">{score}</span>
          </div>
        </div>
      </div>

      <div className="flex justify-center pt-4 pb-2">
        <Mascot
          mood={mascotMood}
          size="small"
          message={
            hearts <= 1
              ? "Cuidado! Última vida!"
              : hearts <= 2
                ? "Atenção! Poucas vidas!"
                : mascotMood === "excited"
                  ? "Muito bem!"
                  : mascotMood === "celebrating"
                    ? "Parabéns!"
                    : "Você consegue!"
          }
          showMessage={mascotMood !== "encouraging" || hearts <= 2}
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

      {hearts === 0 && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-40">
          <div className="bg-white rounded-lg p-6 text-center max-w-sm mx-4">
            <div className="text-4xl mb-4">😔</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Ops! Sem vidas!</h3>
            <p className="text-gray-600 mb-4">Não se preocupe, vamos tentar novamente!</p>
            <div className="text-sm text-gray-500">Reiniciando em alguns segundos...</div>
          </div>
        </div>
      )}
    </div>
  )
}
