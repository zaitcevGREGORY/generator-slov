'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Moon, Sun } from 'lucide-react'

export function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')

  useEffect(() => {
    // Проверяем сохраненную тему или системные настройки
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    const initialTheme = savedTheme || systemTheme
    
    setTheme(initialTheme)
    applyTheme(initialTheme)
  }, [])

  const applyTheme = (newTheme: 'light' | 'dark') => {
    const root = document.documentElement
    if (newTheme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    applyTheme(newTheme)
    localStorage.setItem('theme', newTheme)
  }

  return (
    <Button
      onClick={toggleTheme}
      className="relative h-12 w-12 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800 hover:from-slate-200 hover:to-slate-300 dark:hover:from-slate-600 dark:hover:to-slate-700 border-2 border-slate-200 dark:border-slate-600 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 hover:rotate-12 group"
      title={`Переключить на ${theme === 'light' ? 'темную' : 'светлую'} тему`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/0 to-orange-400/0 dark:from-blue-400/0 dark:to-indigo-400/0 group-hover:from-yellow-400/20 group-hover:to-orange-400/20 dark:group-hover:from-blue-400/20 dark:group-hover:to-indigo-400/20 rounded-xl transition-all duration-300"></div>
      {theme === 'light' ? (
        <Moon className="h-5 w-5 text-slate-700 dark:text-slate-300 relative z-10 transform group-hover:rotate-12 transition-transform duration-300" />
      ) : (
        <Sun className="h-5 w-5 text-slate-700 dark:text-slate-300 relative z-10 transform group-hover:rotate-180 transition-transform duration-300" />
      )}
    </Button>
  )
}