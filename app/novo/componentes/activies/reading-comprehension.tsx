"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface ReadingComprehensionActivityProps {
  activityNumber: number
  onCorrect: () => void
  onWrong: () => void
  lessonId: number
}

const readingActivities = [
  {
    text: "O gato subiu no telhado. Ele estava procurando um lugar para dormir.",
    question: "Onde o gato subiu?",
    options: ["Na árvore", "No telhado", "Na cama"],
    correct: "No telhado",
  },
  {
    text: "Maria gosta de ler livros. Ela lê todos os dias antes de dormir.",
    question: "Quando Maria lê?",
    options: ["De manhã", "À tarde", "Antes de dormir"],
    correct: "Antes de dormir",
  },
  {
    text: "O cachorro correu no parque. Ele estava muito feliz brincando.",
    question: "Como o cachorro estava?",
    options: ["Triste", "Feliz", "Com sono"],
    correct: "Feliz",
  },
  {
    text: "A borboleta voou de flor em flor. Ela estava coletando néctar.",
    question: "O que a borboleta estava fazendo?",
    options: ["Dormindo", "Coletando néctar", "Cantando"],
    correct: "Coletando néctar",
  },
  {
    text: "João plantou uma semente no jardim. Ele regou todos os dias.",
    question: "Onde João plantou a semente?",
    options: ["Na casa", "No jardim", "Na escola"],
    correct: "No jardim",
  },
]

export function ReadingComprehensionActivity({
  activityNumber,
  onCorrect,
  onWrong,
}: ReadingComprehensionActivityProps) {
  const currentActivity = readingActivities[activityNumber]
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
        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold text-blue-800 mb-4">Leia e responda</h3>
        </div>

        {/* Text to read */}
        <div className="mb-6">
          <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-400">
            <p className="text-lg leading-relaxed text-gray-800">{currentActivity.text}</p>
          </div>
        </div>

        {/* Question */}
        <div className="mb-6">
          <h4 className="text-xl font-semibold text-purple-700 mb-4">{currentActivity.question}</h4>
        </div>

        {/* Options */}
        <div className="grid grid-cols-1 gap-3">
          {currentActivity.options.map((option) => (
            <Button
              key={option}
              onClick={() => handleOptionClick(option)}
              disabled={showFeedback}
              className={`
                h-14 text-lg font-medium transition-all duration-200 text-left justify-start
                ${
                  selectedOption === option
                    ? option === currentActivity.correct
                      ? "bg-green-500 hover:bg-green-600 text-white"
                      : "bg-red-500 hover:bg-red-600 text-white"
                    : "bg-indigo-100 hover:bg-indigo-200 text-indigo-800"
                }
              `}
              variant="outline"
            >
              {option}
            </Button>
          ))}
        </div>

        {/* Feedback */}
        {showFeedback && (
          <div className="mt-6 text-center">
            {selectedOption === currentActivity.correct ? (
              <div className="text-green-600 font-bold text-xl">Muito bem! Você entendeu! 📚</div>
            ) : (
              <div className="text-red-600 font-bold text-xl">Leia novamente com atenção! 🤓</div>
            )}
          </div>
        )}
      </Card>
    </div>
  )
}
