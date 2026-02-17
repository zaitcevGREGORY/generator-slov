import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeToggle } from '@/components/ThemeToggle'
import { Toaster } from 'sonner'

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
        <Toaster position="top-right" richColors expand={true} />
        <div className="min-h-screen relative overflow-hidden transition-colors duration-500">
          {/* Animated gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100 dark:from-slate-900 dark:via-indigo-950 dark:to-purple-950"></div>
          
          {/* Geometric pattern overlay */}
          <div className="absolute inset-0 opacity-30 dark:opacity-20" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%234f46e5' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px'
          }}></div>
          
          {/* Floating orbs */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-br from-blue-400/20 to-cyan-400/20 dark:from-blue-500/20 dark:to-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-gradient-to-br from-purple-400/20 to-pink-400/20 dark:from-purple-500/20 dark:to-pink-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-indigo-400/15 to-violet-400/15 dark:from-indigo-500/15 dark:to-violet-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
          </div>
          
          {/* Dot pattern */}
          <div className="absolute inset-0 opacity-20 dark:opacity-10" style={{
            backgroundImage: 'radial-gradient(circle, #4f46e5 1px, transparent 1px)',
            backgroundSize: '30px 30px'
          }}></div>
          
          {/* Grid lines */}
          <div className="absolute inset-0 opacity-10 dark:opacity-5" style={{
            backgroundImage: 'linear-gradient(#4f46e5 1px, transparent 1px), linear-gradient(90deg, #4f46e5 1px, transparent 1px)',
            backgroundSize: '100px 100px'
          }}></div>
          
          {/* Header */}
          <header className="sticky top-0 z-50 border-b border-white/30 dark:border-slate-700/50 bg-white/70 backdrop-blur-2xl dark:bg-slate-900/70 shadow-2xl relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-pink-500/5"></div>
            <div className="container mx-auto px-4 py-5 relative z-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-600 rounded-2xl blur-lg opacity-75 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative w-14 h-14 bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-2xl transform hover:scale-110 hover:rotate-12 transition-all duration-300 cursor-pointer">
                      <span className="text-white font-black text-2xl">Г</span>
                    </div>
                  </div>
                  <div>
                    <h1 className="text-3xl font-black bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-400 dark:via-indigo-400 dark:to-purple-400 bg-clip-text text-transparent drop-shadow-sm">
                      Генератор слов
                    </h1>
                    <p className="text-sm font-semibold text-slate-600 dark:text-slate-300 flex items-center space-x-2">
                      <span>Создавайте уникальные слова по фонетическим правилам</span>
                      <span className="text-lg">✨</span>
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <ThemeToggle />
                </div>
              </div>
            </div>
          </header>
          
          {/* Main Content */}
          <main className="container mx-auto px-4 py-10 relative z-10">
            <div className="max-w-6xl mx-auto">
              {children}
            </div>
          </main>
          
          {/* Footer */}
          <footer className="border-t border-white/30 dark:border-slate-700/50 bg-white/60 backdrop-blur-2xl dark:bg-slate-900/60 mt-16 relative z-10 shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-pink-500/5"></div>
            <div className="container mx-auto px-4 py-10 relative z-10">
              <div className="text-center">
                <div className="flex items-center justify-center space-x-3 mb-4">
                  <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-600 rounded-xl blur-md opacity-75 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative w-10 h-10 bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-600 rounded-xl flex items-center justify-center shadow-xl">
                      <span className="text-white font-black text-lg">Г</span>
                    </div>
                  </div>
                  <span className="font-black text-xl text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-400 dark:via-indigo-400 dark:to-purple-400">
                    Генератор несуществующих слов
                  </span>
                </div>
                <p className="text-sm font-semibold text-slate-600 dark:text-slate-400 mb-5">
                  © 2024 Создано с помощью Next.js, TypeScript и Tailwind CSS
                </p>
                <div className="flex items-center justify-center flex-wrap gap-6 text-sm text-slate-500 dark:text-slate-400 font-medium">
                  <span className="flex items-center space-x-2 px-4 py-2 bg-white/50 dark:bg-slate-800/50 rounded-full backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50">
                    <span className="text-xl">✨</span>
                    <span>Фонетические правила</span>
                  </span>
                  <span className="flex items-center space-x-2 px-4 py-2 bg-white/50 dark:bg-slate-800/50 rounded-full backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50">
                    <span className="text-xl">🎲</span>
                    <span>Случайная генерация</span>
                  </span>
                  <span className="flex items-center space-x-2 px-4 py-2 bg-white/50 dark:bg-slate-800/50 rounded-full backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50">
                    <span className="text-xl">📝</span>
                    <span>История сохранения</span>
                  </span>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  )
}