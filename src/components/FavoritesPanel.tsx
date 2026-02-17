'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Star, Copy, Download, Trash2 } from 'lucide-react'
import { toast } from 'sonner'

interface FavoriteWord {
  id: string
  word: string
  length: number
  addedAt: Date
}

export function FavoritesPanel() {
  const [favorites, setFavorites] = useState<FavoriteWord[]>([])

  // Загружаем избранное из localStorage
  useEffect(() => {
    const savedFavorites = localStorage.getItem('favoriteWords')
    if (savedFavorites) {
      try {
        const favoriteIds = JSON.parse(savedFavorites) as string[]
        // Загружаем полные данные о словах из истории
        const savedHistory = localStorage.getItem('wordHistory')
        if (savedHistory) {
          const history = JSON.parse(savedHistory)
          const favoriteWords: FavoriteWord[] = []

          history.forEach((item: any) => {
            item.words.forEach((word: any) => {
              if (favoriteIds.includes(word.id)) {
                favoriteWords.push({
                  id: word.id,
                  word: word.word,
                  length: word.length,
                  addedAt: new Date(word.createdAt)
                })
              }
            })
          })

          setFavorites(favoriteWords)
        }
      } catch (error) {
        console.error('Ошибка загрузки избранного:', error)
      }
    }
  }, [])

  // Обновляем при изменениях в localStorage
  useEffect(() => {
    const handleStorageChange = () => {
      const savedFavorites = localStorage.getItem('favoriteWords')
      if (savedFavorites) {
        try {
          const favoriteIds = JSON.parse(savedFavorites) as string[]
          const savedHistory = localStorage.getItem('wordHistory')
          if (savedHistory) {
            const history = JSON.parse(savedHistory)
            const favoriteWordsMap = new Map<string, FavoriteWord>()

            history.forEach((item: any) => {
              item.words.forEach((word: any) => {
                if (favoriteIds.includes(word.id) && !favoriteWordsMap.has(word.id)) {
                  favoriteWordsMap.set(word.id, {
                    id: word.id,
                    word: word.word,
                    length: word.length,
                    addedAt: new Date(word.createdAt)
                  })
                }
              })
            })

            setFavorites(Array.from(favoriteWordsMap.values()))
          }
        } catch (error) {
          console.error('Ошибка обновления избранного:', error)
        }
      } else {
        setFavorites([])
      }
    }

    window.addEventListener('storage', handleStorageChange)
    // Также слушаем кастомное событие для обновлений внутри приложения
    window.addEventListener('favoritesUpdated', handleStorageChange)

    return () => {
      window.removeEventListener('storage', handleStorageChange)
      window.removeEventListener('favoritesUpdated', handleStorageChange)
    }
  }, [])

  const removeFromFavorites = (wordId: string) => {
    const savedFavorites = localStorage.getItem('favoriteWords')
    if (savedFavorites) {
      const favoriteIds = JSON.parse(savedFavorites) as string[]
      const updatedIds = favoriteIds.filter(id => id !== wordId)
      localStorage.setItem('favoriteWords', JSON.stringify(updatedIds))

      setFavorites(prev => prev.filter(w => w.id !== wordId))

      // Отправляем событие об обновлении
      window.dispatchEvent(new Event('favoritesUpdated'))

      toast.success('Удалено из избранного')
    }
  }

  const clearAllFavorites = () => {
    localStorage.setItem('favoriteWords', JSON.stringify([]))
    setFavorites([])
    window.dispatchEvent(new Event('favoritesUpdated'))
    toast.success('Избранное очищено')
  }

  const exportFavorites = () => {
    const data = {
      words: favorites.map(w => w.word),
      exportedAt: new Date().toISOString()
    }

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `favorite-words-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)

    toast.success('Избранное экспортировано!', {
      description: `Сохранено ${favorites.length} слов`,
    })
  }

  const copyAllFavorites = () => {
    const text = favorites.map(w => w.word).join('\n')
    navigator.clipboard.writeText(text)
    toast.success('Все избранные слова скопированы!', {
      description: `Скопировано ${favorites.length} слов`,
    })
  }

  return (
    <Card className="border-0 shadow-2xl bg-white/60 dark:bg-slate-800/60 backdrop-blur-3xl backdrop-saturate-150 hover:shadow-3xl transition-all duration-500 overflow-hidden relative group border border-white/20 dark:border-slate-700/50">
      <CardHeader className="pb-6 relative z-10">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 via-amber-600 to-orange-600 rounded-xl flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
              <Star className="w-5 h-5 text-white fill-white" />
            </div>
            <div>
              <CardTitle className="text-2xl font-bold bg-gradient-to-r from-yellow-600 via-amber-600 to-orange-600 dark:from-yellow-400 dark:via-amber-400 dark:to-orange-400 bg-clip-text text-transparent">
                Избранные слова
              </CardTitle>
              <CardDescription className="text-slate-600 dark:text-slate-400 font-medium">
                {favorites.length === 0 ? 'Нет избранных слов' : `Сохранено ${favorites.length} слов`}
              </CardDescription>
            </div>
          </div>
          {favorites.length > 0 && (
            <div className="flex space-x-3">
              <Button onClick={copyAllFavorites} className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 border-0 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                <Copy className="w-4 h-4 mr-2" />
                Копировать
              </Button>
              <Button onClick={exportFavorites} className="bg-blue-100 hover:bg-blue-200 dark:bg-blue-900/30 dark:hover:bg-blue-800/40 text-blue-700 dark:text-blue-300 border-0 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                <Download className="w-4 h-4 mr-2" />
                Экспорт
              </Button>
              <Button onClick={clearAllFavorites} className="bg-red-100 hover:bg-red-200 dark:bg-red-900/30 dark:hover:bg-red-800/40 text-red-700 dark:text-red-300 border-0 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                <Trash2 className="w-4 h-4 mr-2" />
                Очистить
              </Button>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {favorites.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-yellow-100 dark:bg-yellow-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <Star className="w-8 h-8 text-yellow-500" />
            </div>
            <p className="text-slate-500 dark:text-slate-400 text-lg font-medium">
              Избранное пусто
            </p>
            <p className="text-slate-400 dark:text-slate-500 text-sm mt-2">
              Добавьте слова, нажав на звездочку
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4">
            {favorites.map((word, index) => (
              <div
                key={word.id}
                className="group/card relative p-4 md:p-5 bg-white/80 dark:bg-slate-700/80 backdrop-blur-xl rounded-2xl border-2 border-yellow-200/50 dark:border-yellow-600/50 hover:border-yellow-400 dark:hover:border-yellow-500 hover:shadow-2xl hover:shadow-yellow-500/20 dark:hover:shadow-yellow-500/30 hover:scale-105 md:hover:scale-110 transition-all duration-300 overflow-hidden animate-scale-in"
                style={{ animationDelay: `${index * 20}ms` }}
              >
                <div className="text-center relative z-10">
                  <div className="font-mono text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-slate-800 to-slate-600 dark:from-slate-100 dark:to-slate-300 group-hover/card:from-yellow-600 group-hover/card:to-orange-600 dark:group-hover/card:from-yellow-400 dark:group-hover/card:to-orange-400 mb-2 transition-all duration-300">
                    {word.word}
                  </div>
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 bg-slate-100/50 dark:bg-slate-600/50 px-2 py-1 rounded-full inline-block">
                    {word.length} симв.
                  </div>
                </div>
                <div className="absolute top-2 left-2 z-20">
                  <div className="rounded-full p-1.5 shadow-lg bg-yellow-500 dark:bg-yellow-600">
                    <Star className="w-3 h-3 text-white fill-white" />
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    removeFromFavorites(word.id)
                  }}
                  className="absolute top-2 right-2 opacity-0 group-hover/card:opacity-100 transition-all duration-300 transform group-hover/card:scale-125 z-20"
                  title="Удалить из избранного"
                >
                  <div className="bg-red-500 dark:bg-red-600 rounded-full p-1.5 shadow-lg">
                    <Trash2 className="w-3 h-3 text-white" />
                  </div>
                </button>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(word.word)
                    toast.success('Слово скопировано!', {
                      description: word.word,
                    })
                  }}
                  className="absolute bottom-2 right-2 opacity-0 group-hover/card:opacity-100 transition-all duration-300 transform group-hover/card:scale-125 z-20"
                  title="Копировать"
                >
                  <div className="bg-blue-500 dark:bg-blue-600 rounded-full p-1.5 shadow-lg">
                    <Copy className="w-3 h-3 text-white" />
                  </div>
                </button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
