"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { LearningPath } from "@/components/learning-path"
import { BottomNavigation } from "@/components/bottom-navigation"
import { AchievementsScreen } from "@/components/achievements-screen"
import { AchievementNotification } from "@/components/achievement-notification"
import { useProgress } from "@/contexts/progress-context"

export default function HomePage() {
  const [currentScreen, setCurrentScreen] = useState("home")
  const [achievementNotification, setAchievementNotification] = useState<{
    title: string
    description: string
    icon: string
  } | null>(null)

  const { achievements } = useProgress()

  const handleNavigate = (screen: string) => {
    setCurrentScreen(screen)
  }

  const showAchievementNotification = (achievement: { title: string; description: string; icon: string }) => {
    setAchievementNotification(achievement)
  }

  const hideAchievementNotification = () => {
    setAchievementNotification(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-400 to-green-500">
      <Header />
      <main className="flex-1 px-4 py-6">
        {currentScreen === "home" && <LearningPath onAchievementUnlocked={showAchievementNotification} />}
        {currentScreen === "achievements" && <AchievementsScreen onBack={() => setCurrentScreen("home")} />}
        {currentScreen === "lessons" && <LearningPath onAchievementUnlocked={showAchievementNotification} />}
        {currentScreen === "profile" && <LearningPath onAchievementUnlocked={showAchievementNotification} />}
      </main>
      <BottomNavigation currentScreen={currentScreen} onNavigate={handleNavigate} />

      <AchievementNotification achievement={achievementNotification} onClose={hideAchievementNotification} />
    </div>
  )
}
