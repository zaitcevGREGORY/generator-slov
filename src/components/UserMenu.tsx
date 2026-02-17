'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { supabase } from '@/lib/supabase'
import { User, LogOut, LogIn } from 'lucide-react'
import { AuthModal } from './AuthModal'

export function UserMenu() {
  const [user, setUser] = useState<any>(null)
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    checkUser()

    if (supabase) {
      const { data: authListener } = supabase.auth.onAuthStateChange(
        (event, session) => {
          setUser(session?.user ?? null)
        }
      )

      return () => {
        authListener.subscription.unsubscribe()
      }
    }
  }, [])

  const checkUser = async () => {
    if (!supabase) {
      setLoading(false)
      return
    }

    try {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
    } catch (error) {
      console.error('Ошибка проверки пользователя:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    if (!supabase) return

    try {
      await supabase.auth.signOut()
      setUser(null)
    } catch (error) {
      console.error('Ошибка выхода:', error)
    }
  }

  if (loading) {
    return (
      <div className="w-10 h-10 rounded-xl bg-slate-200 dark:bg-slate-700 animate-pulse"></div>
    )
  }

  if (user) {
    return (
      <div className="flex items-center space-x-3">
        <div className="hidden md:flex items-center space-x-2 px-4 py-2 bg-white/80 dark:bg-slate-800/80 rounded-xl border-2 border-slate-200 dark:border-slate-600 backdrop-blur-sm">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
            <User className="w-4 h-4 text-white" />
          </div>
          <div className="text-sm">
            <div className="font-bold text-slate-700 dark:text-slate-300">
              {user.user_metadata?.name || 'Пользователь'}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {user.email}
            </div>
          </div>
        </div>
        <Button
          onClick={handleLogout}
          className="h-12 px-4 bg-gradient-to-r from-red-100 to-rose-200 hover:from-red-200 hover:to-rose-300 dark:from-red-900/30 dark:to-rose-900/30 dark:hover:from-red-800/40 dark:hover:to-rose-800/40 text-red-700 dark:text-red-300 border-0 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
        >
          <LogOut className="w-4 h-4 md:mr-2" />
          <span className="hidden md:inline">Выйти</span>
        </Button>
      </div>
    )
  }

  return (
    <>
      <Button
        onClick={() => setIsAuthModalOpen(true)}
        className="h-12 px-6 bg-gradient-to-r from-blue-500 via-indigo-600 to-purple-600 hover:from-blue-600 hover:via-indigo-700 hover:to-purple-700 text-white font-bold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
      >
        <LogIn className="w-4 h-4 mr-2" />
        Войти
      </Button>

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={checkUser}
      />
    </>
  )
}
