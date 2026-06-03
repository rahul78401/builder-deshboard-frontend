'use client'
import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { projects } from '@/lib/data'
import type { Project, RouteKey } from '@/lib/types'

interface AppContextType {
  currentProject: Project
  setCurrentProject: (p: Project) => void
  currentRoute: RouteKey
  setCurrentRoute: (r: RouteKey) => void
}

const AppContext = createContext<AppContextType>({
  currentProject: projects[0],
  setCurrentProject: () => {},
  currentRoute: 'dashboard',
  setCurrentRoute: () => {},
})

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentProject, setCurrentProjectState] = useState<Project>(projects[0])
  const [currentRoute, setCurrentRoute] = useState<RouteKey>('dashboard')

  useEffect(() => {
    try {
      const stored = localStorage.getItem('ab_pid')
      if (stored) {
        const found = projects.find(p => p.id === stored)
        if (found) setCurrentProjectState(found)
      }
    } catch {}
  }, [])

  const setCurrentProject = (p: Project) => {
    setCurrentProjectState(p)
    try { localStorage.setItem('ab_pid', p.id) } catch {}
  }

  return (
    <AppContext.Provider value={{ currentProject, setCurrentProject, currentRoute, setCurrentRoute }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  return useContext(AppContext)
}
