"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  unlocked: boolean
  unlockedAt?: Date
}

interface ProgressContextType {
  xp: number
  streak: number
  hearts: number
  trophies: number
  achievements: Achievement[]
  addXP: (amount: number) => void
  useHeart: () => void
  restoreHearts: () => void
  incrementStreak: () => void
  unlockAchievement: (achievementId: string) => void
  checkAchievements: () => void
}

const defaultAchievements: Achievement[] = [
  {
    id: "first_lesson",
    title: "Primeira Lição",
    description: "Complete sua primeira atividade",
    icon: "🌟",
    unlocked: false,
  },
  {
    id: "vowel_master",
    title: "Mestre das Vogais",
    description: "Complete todas as atividades de vogais",
    icon: "🅰️",
    unlocked: false,
  },
  {
    id: "consonant_expert",
    title: "Expert em Consoantes",
    description: "Complete todas as atividades de consoantes",
    icon: "🅱️",
    unlocked: false,
  },
  {
    id: "syllable_builder",
    title: "Construtor de Sílabas",
    description: "Complete 10 atividades de sílabas",
    icon: "🔤",
    unlocked: false,
  },
  {
    id: "word_wizard",
    title: "Mago das Palavras",
    description: "Complete 20 atividades de palavras",
    icon: "📖",
    unlocked: false,
  },
  {
    id: "streak_champion",
    title: "Campeão da Sequência",
    description: "Mantenha uma sequência de 7 dias",
    icon: "🔥",
    unlocked: false,
  },
  {
    id: "perfect_score",
    title: "Pontuação Perfeita",
    description: "Complete uma lição sem errar",
    icon: "💯",
    unlocked: false,
  },
  {
    id: "reading_star",
    title: "Estrela da Leitura",
    description: "Alcance 500 pontos de XP",
    icon: "⭐",
    unlocked: false,
  },
]

const ProgressContext = createContext<ProgressContextType | undefined>(undefined)

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [xp, setXP] = useState(250)
  const [streak, setStreak] = useState(7)
  const [hearts, setHearts] = useState(5)
  const [trophies, setTrophies] = useState(3)
  const [achievements, setAchievements] = useState<Achievement[]>(defaultAchievements)

  const addXP = (amount: number) => {
    setXP((prev) => prev + amount)
  }

  const useHeart = () => {
    setHearts((prev) => Math.max(0, prev - 1))
  }

  const restoreHearts = () => {
    setHearts(5)
  }

  const incrementStreak = () => {
    setStreak((prev) => prev + 1)
  }

  const unlockAchievement = (achievementId: string) => {
    setAchievements((prev) =>
      prev.map((achievement) =>
        achievement.id === achievementId && !achievement.unlocked
          ? { ...achievement, unlocked: true, unlockedAt: new Date() }
          : achievement,
      ),
    )
    setTrophies((prev) => prev + 1)
  }

  const checkAchievements = () => {
    // Check XP-based achievements
    if (xp >= 500 && !achievements.find((a) => a.id === "reading_star")?.unlocked) {
      unlockAchievement("reading_star")
    }

    // Check streak-based achievements
    if (streak >= 7 && !achievements.find((a) => a.id === "streak_champion")?.unlocked) {
      unlockAchievement("streak_champion")
    }
  }

  return (
    <ProgressContext.Provider
      value={{
        xp,
        streak,
        hearts,
        trophies,
        achievements,
        addXP,
        useHeart,
        restoreHearts,
        incrementStreak,
        unlockAchievement,
        checkAchievements,
      }}
    >
      {children}
    </ProgressContext.Provider>
  )
}

export function useProgress() {
  const context = useContext(ProgressContext)
  if (context === undefined) {
    throw new Error("useProgress must be used within a ProgressProvider")
  }
  return context
}
