"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { LearningPath } from "@/components/learning-path"
import { BottomNavigation } from "@/components/bottom-navigation"
import { AchievementsScreen } from "@/components/achievements-screen"
import { ProfileScreen } from "@/components/profile-screen"
import { TeacherDashboard } from "@/components/teacher-dashboard"
import { TeacherInterface } from "@/components/teacher-interface"
import { AchievementNotification } from "@/components/achievement-notification"
import { AchievementCelebration } from "@/components/achievement-celebration"
import { WelcomeScreen } from "@/components/welcome-screen"
import { AuthScreen } from "@/components/auth-screen"
import { useProgress } from "@/contexts/progress-context"
import { useAuth } from "@/contexts/auth-context"

export default function HomePage() {
  const [currentScreen, setCurrentScreen] = useState("home")
  const [showWelcome, setShowWelcome] = useState(true)
  const [showAuth, setShowAuth] = useState(false)
  const [achievementNotification, setAchievementNotification] = useState<{
    title: string
    description: string
    icon: string
  } | null>(null)
  const [celebrationAchievement, setCelebrationAchievement] = useState<{
    id: string
    title: string
    description: string
    icon: string
    unlocked: boolean
    unlockedAt?: Date
  } | null>(null)

  const { achievements } = useProgress()
  const { user, isLoading } = useAuth()

  const handleNavigate = (screen: string) => {
    setCurrentScreen(screen)
  }

  const showAchievementNotification = (achievement: { title: string; description: string; icon: string }) => {
    setAchievementNotification(achievement)
    const fullAchievement = achievements.find((a) => a.title === achievement.title)
    if (fullAchievement) {
      setCelebrationAchievement(fullAchievement)
    }
  }

  const hideAchievementNotification = () => {
    setAchievementNotification(null)
  }

  const hideCelebration = () => {
    setCelebrationAchievement(null)
  }

  const handleGetStarted = () => {
    setShowWelcome(false)
    setShowAuth(true)
  }

  const handleAuthBack = () => {
    setShowAuth(false)
    setShowWelcome(true)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-400 to-green-500 flex items-center justify-center">
        <div className="text-white text-xl">Carregando...</div>
      </div>
    )
  }

  if (!user) {
    if (showWelcome) {
      return <WelcomeScreen onGetStarted={handleGetStarted} />
    }
    if (showAuth) {
      return <AuthScreen onBack={handleAuthBack} />
    }
  }

  // Show teacher interface for teachers
  if (user?.type === "teacher") {
    return <TeacherInterface onNavigate={handleNavigate} />
  }

  // Show dashboard for parents
  if (user?.type === "parent") {
    return <TeacherDashboard onBack={() => setCurrentScreen("home")} />
  }

  // Default interface for children
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-400 to-green-500">
      <Header />
      <main className="flex-1 px-4 py-6">
        {currentScreen === "home" && <LearningPath onAchievementUnlocked={showAchievementNotification} />}
        {currentScreen === "achievements" && <AchievementsScreen onBack={() => setCurrentScreen("home")} />}
        {currentScreen === "lessons" && <LearningPath onAchievementUnlocked={showAchievementNotification} />}
        {currentScreen === "profile" && <ProfileScreen onBack={() => setCurrentScreen("home")} />}
      </main>
      <BottomNavigation currentScreen={currentScreen} onNavigate={handleNavigate} />

      <AchievementNotification achievement={achievementNotification} onClose={hideAchievementNotification} />
      <AchievementCelebration achievement={celebrationAchievement} onClose={hideCelebration} />
    </div>
  )
}
