"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface RhymeMatchingActivityProps {
  activityNumber: number
  onCorrect: () => void
  onWrong: () => void
  lessonId: number
}

const rhymeActivities = [
  {
    word: "GATO",
    image: "/tabby-cat-sunbeam.png",
    options: ["PATO", "CASA", "BOLA"],
    correct: "PATO",
  },
  {
    word: "FLOR",
    image: "/single-vibrant-flower.png",
    options: ["COR", "PÉ", "MÃO"],
    correct: "COR",
  },
  {
    word: "CORAÇÃO",
    image: "/anatomical-heart.png",
    options: ["LIMÃO", "CASA", "PEIXE"],
    correct: "LIMÃO",
  },
  {
    word: "SAPATO",
    image: "/single-leather-shoe.png",
    options: ["RATO", "LIVRO", "MESA"],
    correct: "RATO",
  },
  {
    word: "BALÃO",
    image: "/colorful-hot-air-balloon.png",
    options: ["MAMÃO", "GATO", "FLOR"],
    correct: "MAMÃO",
  },
]

export function RhymeMatchingActivity({ activityNumber, onCorrect, onWrong }: RhymeMatchingActivityProps) {
  const currentActivity = rhymeActivities[activityNumber]
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [showFeedback, setShowFeedback] = useState(false)

  const handleOptionClick = (option: string) => {
    setSelectedOption(option)
    setShowFeedback(true)

    setTimeout(() => {
      if (option === currentActivity.correct) {
        onCorrect()
      } else {
        onWrong()
      }
      setSelectedOption(null)
      setShowFeedback(false)
    }, 1500)
  }

  if (!currentActivity) return null

  return (
    <div className="max-w-md mx-auto">
      <Card className="p-6 bg-white/95 backdrop-blur-sm">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-blue-800 mb-4">Qual palavra rima?</h3>

          <div className="mb-6">
            <img
              src={currentActivity.image || "/placeholder.svg"}
              alt={currentActivity.word}
              className="w-24 h-24 mx-auto rounded-lg mb-4"
            />
            <div className="text-3xl font-bold text-purple-600 mb-2">{currentActivity.word}</div>
            <p className="text-lg text-blue-600">Encontre a palavra que rima!</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {currentActivity.options.map((option) => (
            <Button
              key={option}
              onClick={() => handleOptionClick(option)}
              disabled={showFeedback}
              className={`
                h-14 text-xl font-bold transition-all duration-200
                ${
                  selectedOption === option
                    ? option === currentActivity.correct
                      ? "bg-green-500 hover:bg-green-600 text-white"
                      : "bg-red-500 hover:bg-red-600 text-white"
                    : "bg-purple-100 hover:bg-purple-200 text-purple-800"
                }
              `}
              variant="outline"
            >
              {option}
            </Button>
          ))}
        </div>

        {showFeedback && (
          <div className="mt-6 text-center">
            {selectedOption === currentActivity.correct ? (
              <div className="text-green-600 font-bold text-xl">Perfeito! Elas rimam! 🎵</div>
            ) : (
              <div className="text-red-600 font-bold text-xl">Ops! Tente outra palavra! 🤔</div>
            )}
          </div>
        )}
      </Card>
    </div>
  )
}
