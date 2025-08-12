"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface LetterIdentificationActivityProps {
  activityNumber: number
  onCorrect: () => void
  onWrong: () => void
  lessonId: number
}

const vowelActivities = [
  { letter: "A", options: ["A", "E", "I"], sound: "/a/" },
  { letter: "E", options: ["E", "I", "O"], sound: "/e/" },
  { letter: "I", options: ["I", "A", "U"], sound: "/i/" },
  { letter: "O", options: ["O", "U", "A"], sound: "/o/" },
  { letter: "U", options: ["U", "O", "E"], sound: "/u/" },
]

const consonantActivities = [
  { letter: "B", options: ["B", "D", "P"], sound: "/b/" },
  { letter: "C", options: ["C", "G", "Q"], sound: "/k/" },
  { letter: "D", options: ["D", "B", "P"], sound: "/d/" },
  { letter: "F", options: ["F", "V", "P"], sound: "/f/" },
  { letter: "G", options: ["G", "C", "Q"], sound: "/g/" },
]

export function LetterIdentificationActivity({
  activityNumber,
  onCorrect,
  onWrong,
  lessonId,
}: LetterIdentificationActivityProps) {
  const activities = lessonId === 1 ? vowelActivities : consonantActivities
  const currentActivity = activities[activityNumber]
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [showFeedback, setShowFeedback] = useState(false)

  const handleOptionClick = (option: string) => {
    setSelectedOption(option)
    setShowFeedback(true)

    setTimeout(() => {
      if (option === currentActivity.letter) {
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
          <h3 className="text-2xl font-bold text-blue-800 mb-4">Qual é esta letra?</h3>

          {/* Large letter display */}
          <div className="w-32 h-32 mx-auto bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mb-4 shadow-lg">
            <span className="text-6xl font-bold text-white">{currentActivity.letter}</span>
          </div>

          <p className="text-lg text-blue-600 mb-6">
            Som: <span className="font-bold">{currentActivity.sound}</span>
          </p>
        </div>

        {/* Options */}
        <div className="grid grid-cols-3 gap-4">
          {currentActivity.options.map((option) => (
            <Button
              key={option}
              onClick={() => handleOptionClick(option)}
              disabled={showFeedback}
              className={`
                h-16 text-2xl font-bold transition-all duration-200
                ${
                  selectedOption === option
                    ? option === currentActivity.letter
                      ? "bg-green-500 hover:bg-green-600 text-white"
                      : "bg-red-500 hover:bg-red-600 text-white"
                    : "bg-blue-100 hover:bg-blue-200 text-blue-800"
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
            {selectedOption === currentActivity.letter ? (
              <div className="text-green-600 font-bold text-xl">Muito bem! 🎉</div>
            ) : (
              <div className="text-red-600 font-bold text-xl">Tente novamente! 💪</div>
            )}
          </div>
        )}
      </Card>
    </div>
  )
}
