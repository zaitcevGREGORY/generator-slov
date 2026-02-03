import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeToggle } from '@/components/ThemeToggle'

const inter = Inter({ subsets: ['latin', 'cyrillic'] })

export const metadata: Metadata = {
  title: 'Генератор несуществующих слов',
  description: 'Создавайте уникальные несуществующие слова русского языка по фонетическим правилам',
  keywords: 'генератор слов, русский язык, фонетика, несуществующие слова',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body className={inter.className}>
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-indigo-950 transition-colors duration-300">
          {/* Header */}
          <header className="sticky top-0 z-50 border-b border-white/20 bg-white/80 backdrop-blur-xl dark:bg-slate-900/80 dark:border-slate-700/50 shadow-sm">
            <div className="container mx-auto px-4 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold text-lg">Г</span>
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
                      Генератор слов
                    </h1>
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                      Создавайте уникальные слова по фонетическим правилам
                    </p>
                  </div>
                </div>
                <ThemeToggle />
              </div>
            </div>
          </header>
          
          {/* Main Content */}
          <main className="container mx-auto px-4 py-8">
            <div className="max-w-6xl mx-auto">
              {children}
            </div>
          </main>
          
          {/* Footer */}
          <footer className="border-t border-white/20 bg-white/50 backdrop-blur-xl dark:bg-slate-900/50 dark:border-slate-700/50 mt-16">
            <div className="container mx-auto px-4 py-8">
              <div className="text-center">
                <div className="flex items-center justify-center space-x-2 mb-2">
                  <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-xs">Г</span>
                  </div>
                  <span className="font-semibold text-slate-700 dark:text-slate-300">
                    Генератор несуществующих слов
                  </span>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  © 2024 Создано с помощью Next.js, TypeScript и Tailwind CSS
                </p>
                <div className="flex items-center justify-center space-x-4 mt-4 text-xs text-slate-400 dark:text-slate-500">
                  <span>✨ Фонетические правила</span>
                  <span>•</span>
                  <span>🎲 Случайная генерация</span>
                  <span>•</span>
                  <span>📝 История сохранения</span>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  )
}