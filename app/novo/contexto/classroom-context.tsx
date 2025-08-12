"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

export interface Classroom {
  id: string
  name: string
  code: string
  teacherId: string
  teacherName: string
  description: string
  createdAt: Date
  studentCount: number
  isActive: boolean
}

export interface ClassroomStudent {
  id: string
  name: string
  avatar: string
  level: number
  xp: number
  streak: number
  trophies: number
  lastActivity: Date
  completedLessons: number
  totalLessons: number
  joinedAt: Date
}

interface ClassroomContextType {
  classrooms: Classroom[]
  currentClassroom: Classroom | null
  classroomStudents: ClassroomStudent[]
  createClassroom: (name: string, description: string) => Promise<Classroom>
  joinClassroom: (code: string) => Promise<boolean>
  leaveClassroom: (classroomId: string) => Promise<boolean>
  setCurrentClassroom: (classroom: Classroom | null) => void
  getClassroomStudents: (classroomId: string) => Promise<ClassroomStudent[]>
  deleteClassroom: (classroomId: string) => Promise<boolean>
}

const ClassroomContext = createContext<ClassroomContextType | undefined>(undefined)

// Mock data for classrooms
const mockClassrooms: Classroom[] = [
  {
    id: "1",
    name: "Turma do 1º Ano A",
    code: "ABC123",
    teacherId: "teacher1",
    teacherName: "Prof. Maria Silva",
    description: "Turma de alfabetização para crianças de 6-7 anos",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30),
    studentCount: 15,
    isActive: true,
  },
  {
    id: "2",
    name: "Turma Especial - Reforço",
    code: "DEF456",
    teacherId: "teacher1",
    teacherName: "Prof. Maria Silva",
    description: "Turma de reforço para alfabetização",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 15),
    studentCount: 8,
    isActive: true,
  },
]

const mockStudents: ClassroomStudent[] = [
  {
    id: "1",
    name: "Ana Silva",
    avatar: "/girl-student.png",
    level: 3,
    xp: 280,
    streak: 5,
    trophies: 4,
    lastActivity: new Date(Date.now() - 1000 * 60 * 60 * 2),
    completedLessons: 6,
    totalLessons: 10,
    joinedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 20),
  },
  {
    id: "2",
    name: "João Santos",
    avatar: "/boy-student.png",
    level: 2,
    xp: 150,
    streak: 3,
    trophies: 2,
    lastActivity: new Date(Date.now() - 1000 * 60 * 60 * 24),
    completedLessons: 3,
    totalLessons: 10,
    joinedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 18),
  },
  {
    id: "3",
    name: "Maria Costa",
    avatar: "/girl-student-2.png",
    level: 4,
    xp: 420,
    streak: 8,
    trophies: 6,
    lastActivity: new Date(Date.now() - 1000 * 60 * 30),
    completedLessons: 8,
    totalLessons: 10,
    joinedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 25),
  },
]

export function ClassroomProvider({ children }: { children: ReactNode }) {
  const [classrooms, setClassrooms] = useState<Classroom[]>(mockClassrooms)
  const [currentClassroom, setCurrentClassroom] = useState<Classroom | null>(null)
  const [classroomStudents, setClassroomStudents] = useState<ClassroomStudent[]>([])

  const createClassroom = async (name: string, description: string): Promise<Classroom> => {
    const newClassroom: Classroom = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      code: Math.random().toString(36).substr(2, 6).toUpperCase(),
      teacherId: "current-teacher-id",
      teacherName: "Professor Atual",
      description,
      createdAt: new Date(),
      studentCount: 0,
      isActive: true,
    }

    setClassrooms((prev) => [...prev, newClassroom])
    return newClassroom
  }

  const joinClassroom = async (code: string): Promise<boolean> => {
    const classroom = classrooms.find((c) => c.code === code.toUpperCase())
    if (classroom) {
      // Simulate joining classroom
      setCurrentClassroom(classroom)
      return true
    }
    return false
  }

  const leaveClassroom = async (classroomId: string): Promise<boolean> => {
    // Simulate leaving classroom
    if (currentClassroom?.id === classroomId) {
      setCurrentClassroom(null)
    }
    return true
  }

  const getClassroomStudents = async (classroomId: string): Promise<ClassroomStudent[]> => {
    // Simulate fetching students for a classroom
    setClassroomStudents(mockStudents)
    return mockStudents
  }

  const deleteClassroom = async (classroomId: string): Promise<boolean> => {
    setClassrooms((prev) => prev.filter((c) => c.id !== classroomId))
    if (currentClassroom?.id === classroomId) {
      setCurrentClassroom(null)
    }
    return true
  }

  return (
    <ClassroomContext.Provider
      value={{
        classrooms,
        currentClassroom,
        classroomStudents,
        createClassroom,
        joinClassroom,
        leaveClassroom,
        setCurrentClassroom,
        getClassroomStudents,
        deleteClassroom,
      }}
    >
      {children}
    </ClassroomContext.Provider>
  )
}

export function useClassroom() {
  const context = useContext(ClassroomContext)
  if (context === undefined) {
    throw new Error("useClassroom must be used within a ClassroomProvider")
  }
  return context
}
