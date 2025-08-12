"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface WordCompletionActivityProps {
  activityNumber: number
  onCorrect: () => void
  onWrong: () => void
  lessonId: number
}

const wordActivities = [
  {
    sentence: "O ___ está no céu",
    correctWord: "SOL",
    options: ["SOL", "MAR", "CÃO"],
    image: "☀️",
  },
  {
    sentence: "A ___ é vermelha",
    correctWord: "MAÇÃ",
    options: ["MAÇÃ", "CASA", "BOLA"],
    image: "🍎",
  },
  {
    sentence: "O ___ faz miau",
    correctWord: "GATO",
    options: ["GATO", "PATO", "RATO"],
    image: "🐱",
  },
  {
    sentence: "A ___ voa alto",
    correctWord: "AVE",
    options: ["AVE", "UVA", "OVO"],
    image: "🐦",
  },
  {
    sentence: "O ___ é azul",
    correctWord: "CÉU",
    options: ["CÉU", "PÉ", "MÃO"],
    image: "🌌",
  },
]

export function WordCompletionActivity({ activityNumber, onCorrect, onWrong }: WordCompletionActivityProps) {
  const currentActivity = wordActivities[activityNumber]
  const [selectedWord, setSelectedWord] = useState<string | null>(null)
  const [showFeedback, setShowFeedback] = useState(false)

  const handleWordClick = (word: string) => {
    setSelectedWord(word)
    setShowFeedback(true)

    setTimeout(() => {
      if (word === currentActivity.correctWord) {
        onCorrect()
      } else {
        onWrong()
      }
      setSelectedWord(null)
      setShowFeedback(false)
    }, 1500)
  }

  if (!currentActivity) return null

  return (
    <div className="max-w-md mx-auto">
      <Card className="p-6 bg-white/95 backdrop-blur-sm">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-blue-800 mb-6">Complete a frase</h3>

          {/* Image */}
          <div className="text-6xl mb-6">{currentActivity.image}</div>

          {/* Sentence */}
          <div className="text-xl font-semibold text-gray-700 mb-8 leading-relaxed">
            {currentActivity.sentence.split("___").map((part, index) => (
              <span key={index}>
                {part}
                {index === 0 && (
                  <span className="inline-block min-w-[100px] mx-2 px-3 py-1 border-b-2 border-blue-400 text-blue-600 font-bold">
                    {selectedWord || "___"}
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>

        {/* Word options */}
        <div className="grid grid-cols-1 gap-3">
          {currentActivity.options.map((word) => (
            <Button
              key={word}
              onClick={() => handleWordClick(word)}
              disabled={showFeedback}
              className={`
                h-14 text-lg font-bold transition-all duration-200
                ${
                  selectedWord === word
                    ? word === currentActivity.correctWord
                      ? "bg-green-500 hover:bg-green-600 text-white"
                      : "bg-red-500 hover:bg-red-600 text-white"
                    : "bg-purple-100 hover:bg-purple-200 text-purple-800"
                }
              `}
              variant="outline"
            >
              {word}
            </Button>
          ))}
        </div>

        {/* Feedback */}
        {showFeedback && (
          <div className="mt-6 text-center">
            {selectedWord === currentActivity.correctWord ? (
              <div className="text-green-600 font-bold text-xl">Excelente! 🎊</div>
            ) : (
              <div className="text-red-600 font-bold text-xl">Continue tentando! 💫</div>
            )}
          </div>
        )}
      </Card>
    </div>
  )
}
