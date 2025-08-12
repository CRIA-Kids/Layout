"use client"

import { useEffect, useState } from "react"

interface FloatingElement {
  id: number
  emoji: string
  x: number
  y: number
  delay: number
}

export function FloatingElements() {
  const [elements, setElements] = useState<FloatingElement[]>([])

  useEffect(() => {
    const floatingEmojis = ["⭐", "🌟", "✨", "🎈", "🎊", "🌈", "🦋", "🌸"]
    const newElements = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      emoji: floatingEmojis[i],
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 5,
    }))
    setElements(newElements)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {elements.map((element) => (
        <div
          key={element.id}
          className="absolute text-2xl opacity-20 animate-float"
          style={{
            left: `${element.x}%`,
            top: `${element.y}%`,
            animationDelay: `${element.delay}s`,
            animationDuration: "6s",
          }}
        >
          {element.emoji}
        </div>
      ))}
    </div>
  )
}
