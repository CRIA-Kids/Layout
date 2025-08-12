import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "./globals.css"
import { ProgressProvider } from "@/contexts/progress-context"
import { AuthProvider } from "@/contexts/auth-context"
import { ClassroomProvider } from "@/contexts/classroom-context"
import { Toaster } from "@/components/ui/toaster"

export const metadata: Metadata = {
  title: "ABC Kids - Alfabetização Divertida",
  description: "Plataforma de alfabetização infantil inspirada no Duolingo",
  generator: "v0.dev",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
      </head>
      <body>
        <AuthProvider>
          <ClassroomProvider>
            <ProgressProvider>{children}</ProgressProvider>
          </ClassroomProvider>
        </AuthProvider>
        <Toaster />
      </body>
    </html>
  )
}
