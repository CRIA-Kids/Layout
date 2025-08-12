"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface SentenceBuildingActivityProps {
  activityNumber: number
  onCorrect: () => void
  onWrong: () => void
  lessonId: number
}

const sentenceActivities = [
  {
    image: "/playful-cat.png",
    correctSentence: ["O", "GATO", "BRINCA"],
    words: ["GATO", "BRINCA", "O", "CASA", "COME"],
  },
  {
    image: "/girl-reading.png",
    correctSentence: ["A", "MENINA", "LÊ"],
    words: ["MENINA", "LÊ", "A", "CORRE", "BOLA"],
  },
  {
    image: "/boy-eating-apple.png",
    correctSentence: ["O", "MENINO", "COME"],
    words: ["MENINO", "COME", "O", "DORME", "ÁGUA"],
  },
  {
    image: "/dog-running.png",
    correctSentence: ["O", "CACHORRO", "CORRE"],
    words: ["CACHORRO", "CORRE", "O", "VOLA", "PEIXE"],
  },
  {
    image: "/bird-in-flight.png",
    correctSentence: ["O", "PÁSSARO", "VOLA"],
    words: ["PÁSSARO", "VOLA", "O", "NADA", "CASA"],
  },
]

export function SentenceBuildingActivity({ activityNumber, onCorrect, onWrong }: SentenceBuildingActivityProps) {
  const currentActivity = sentenceActivities[activityNumber]
  const [selectedWords, setSelectedWords] = useState<string[]>([])
  const [availableWords, setAvailableWords] = useState(currentActivity?.words || [])
  const [showFeedback, setShowFeedback] = useState(false)

  const handleWordClick = (word: string, fromSelected: boolean) => {
    if (showFeedback) return

    if (fromSelected) {
      // Remove from selected, add back to available
      setSelectedWords(selectedWords.filter((w) => w !== word))
      setAvailableWords([...availableWords, word])
    } else {
      // Add to selected, remove from available
      setSelectedWords([...selectedWords, word])
      setAvailableWords(availableWords.filter((w) => w !== word))
    }
  }

  const handleCheckAnswer = () => {
    setShowFeedback(true)
    const isCorrect =
      selectedWords.length === currentActivity.correctSentence.length &&
      selectedWords.every((word, index) => word === currentActivity.correctSentence[index])

    setTimeout(() => {
      if (isCorrect) {
        onCorrect()
      } else {
        onWrong()
        // Reset for retry
        setSelectedWords([])
        setAvailableWords(currentActivity.words)
      }
      setShowFeedback(false)
    }, 1500)
  }

  if (!currentActivity) return null

  return (
    <div className="max-w-md mx-auto">
      <Card className="p-6 bg-white/95 backdrop-blur-sm">
        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold text-blue-800 mb-4">Monte a frase!</h3>

          <img
            src={currentActivity.image || "/placeholder.svg"}
            alt="Atividade"
            className="w-32 h-32 mx-auto rounded-lg mb-4"
          />

          <p className="text-lg text-blue-600">Organize as palavras para formar uma frase</p>
        </div>

        {/* Selected words area */}
        <div className="mb-6">
          <h4 className="text-lg font-semibold text-gray-700 mb-3">Sua frase:</h4>
          <div className="min-h-[60px] bg-blue-50 rounded-lg p-3 border-2 border-dashed border-blue-300">
            <div className="flex flex-wrap gap-2">
              {selectedWords.map((word, index) => (
                <Button
                  key={`${word}-${index}`}
                  onClick={() => handleWordClick(word, true)}
                  className="bg-blue-500 hover:bg-blue-600 text-white"
                  size="sm"
                >
                  {word}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Available words */}
        <div className="mb-6">
          <h4 className="text-lg font-semibold text-gray-700 mb-3">Palavras disponíveis:</h4>
          <div className="flex flex-wrap gap-2">
            {availableWords.map((word, index) => (
              <Button
                key={`${word}-${index}`}
                onClick={() => handleWordClick(word, false)}
                className="bg-gray-200 hover:bg-gray-300 text-gray-800"
                size="sm"
                disabled={showFeedback}
              >
                {word}
              </Button>
            ))}
          </div>
        </div>

        {/* Check button */}
        <Button
          onClick={handleCheckAnswer}
          disabled={selectedWords.length === 0 || showFeedback}
          className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3"
        >
          Verificar Frase
        </Button>

        {/* Feedback */}
        {showFeedback && (
          <div className="mt-4 text-center">
            {selectedWords.join(" ") === currentActivity.correctSentence.join(" ") ? (
              <div className="text-green-600 font-bold text-xl">Excelente! Frase perfeita! 📝</div>
            ) : (
              <div className="text-red-600 font-bold text-xl">Quase lá! Tente reorganizar! 🔄</div>
            )}
          </div>
        )}
      </Card>
    </div>
  )
}
