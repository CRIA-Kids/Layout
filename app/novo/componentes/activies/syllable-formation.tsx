"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface SyllableFormationActivityProps {
  activityNumber: number
  onCorrect: () => void
  onWrong: () => void
  lessonId: number
}

const syllableActivities = [
  {
    word: "CASA",
    syllables: ["CA", "SA"],
    options: ["CA", "CO", "SA", "SO"],
    image: "🏠",
  },
  {
    word: "BOLA",
    syllables: ["BO", "LA"],
    options: ["BO", "BA", "LA", "LO"],
    image: "⚽",
  },
  {
    word: "GATO",
    syllables: ["GA", "TO"],
    options: ["GA", "GO", "TO", "TA"],
    image: "🐱",
  },
  {
    word: "PATO",
    syllables: ["PA", "TO"],
    options: ["PA", "PE", "TO", "TA"],
    image: "🦆",
  },
  {
    word: "MALA",
    syllables: ["MA", "LA"],
    options: ["MA", "ME", "LA", "LI"],
    image: "🧳",
  },
]

export function SyllableFormationActivity({ activityNumber, onCorrect, onWrong }: SyllableFormationActivityProps) {
  const currentActivity = syllableActivities[activityNumber]
  const [selectedSyllables, setSelectedSyllables] = useState<string[]>([])
  const [showFeedback, setShowFeedback] = useState(false)

  const handleSyllableClick = (syllable: string) => {
    if (selectedSyllables.includes(syllable)) {
      setSelectedSyllables(selectedSyllables.filter((s) => s !== syllable))
    } else if (selectedSyllables.length < 2) {
      const newSelected = [...selectedSyllables, syllable]
      setSelectedSyllables(newSelected)

      if (newSelected.length === 2) {
        setShowFeedback(true)
        setTimeout(() => {
          const isCorrect = newSelected.join("") === currentActivity.syllables.join("")
          if (isCorrect) {
            onCorrect()
          } else {
            onWrong()
          }
          setSelectedSyllables([])
          setShowFeedback(false)
        }, 1500)
      }
    }
  }

  if (!currentActivity) return null

  return (
    <div className="max-w-md mx-auto">
      <Card className="p-6 bg-white/95 backdrop-blur-sm">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-blue-800 mb-4">Forme a palavra</h3>

          {/* Image */}
          <div className="text-8xl mb-4">{currentActivity.image}</div>

          {/* Word formation area */}
          <div className="flex justify-center gap-2 mb-6">
            {[0, 1].map((index) => (
              <div
                key={index}
                className="w-16 h-16 border-2 border-dashed border-blue-300 rounded-lg flex items-center justify-center bg-blue-50"
              >
                <span className="text-2xl font-bold text-blue-800">{selectedSyllables[index] || ""}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Syllable options */}
        <div className="grid grid-cols-2 gap-3">
          {currentActivity.options.map((syllable) => (
            <Button
              key={syllable}
              onClick={() => handleSyllableClick(syllable)}
              disabled={showFeedback}
              className={`
                h-14 text-xl font-bold transition-all duration-200
                ${
                  selectedSyllables.includes(syllable)
                    ? "bg-blue-500 hover:bg-blue-600 text-white"
                    : "bg-yellow-100 hover:bg-yellow-200 text-yellow-800"
                }
              `}
              variant="outline"
            >
              {syllable}
            </Button>
          ))}
        </div>

        {/* Feedback */}
        {showFeedback && (
          <div className="mt-6 text-center">
            {selectedSyllables.join("") === currentActivity.syllables.join("") ? (
              <div className="text-green-600 font-bold text-xl">Perfeito! 🌟</div>
            ) : (
              <div className="text-red-600 font-bold text-xl">Quase lá! 🤔</div>
            )}
          </div>
        )}
      </Card>
    </div>
  )
}
