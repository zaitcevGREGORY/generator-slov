'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Slider } from '@/components/ui/slider'
import { generateWords, DEFAULT_SETTINGS } from '@/lib/wordGenerator'
import { GeneratedWord, GenerationSettings } from '@/types'
import { Shuffle, Download, Copy, Star, Sparkles } from 'lucide-react'
import { toast } from 'sonner'

interface WordGeneratorProps {
  onWordsGenerated: (words: GeneratedWord[], settings: GenerationSettings) => void
}

export function WordGenerator({ onWordsGenerated }: WordGeneratorProps) {
  const [settings, setSettings] = useState<GenerationSettings>(DEFAULT_SETTINGS)
  const [generatedWords, setGeneratedWords] = useState<GeneratedWord[]>([])
  const [isGenerating, setIsGenerating] = useState(false)
  const [favorites, setFavorites] = useState<Set<string>>(new Set())

  // Загружаем избранное из localStorage
  useEffect(() => {
    const savedFavorites = localStorage.getItem('favoriteWords')
    if (savedFavorites) {
      setFavorites(new Set(JSON.parse(savedFavorites)))
    }
  }, [])

  // Сохраняем избранное в localStorage
  useEffect(() => {
    localStorage.setItem('favoriteWords', JSON.stringify(Array.from(favorites)))
    // Отправляем событие для обновления других компонентов
    window.dispatchEvent(new Event('favoritesUpdated'))
  }, [favorites])

  const toggleFavorite = (wordId: string) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev)
      const isAdding = !newFavorites.has(wordId)

      if (newFavorites.has(wordId)) {
        newFavorites.delete(wordId)
      } else {
        newFavorites.add(wordId)
      }

      if (isAdding) {
        toast.success('Добавлено в избранное', {
          icon: <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />,
        })
      }

      return newFavorites
    })
  }

  const handleGenerate = async () => {
    setIsGenerating(true)

    // Имитируем небольшую задержку для UX
    await new Promise(resolve => setTimeout(resolve, 300))

    const words = generateWords(settings)
    setGeneratedWords(words)
    onWordsGenerated(words, settings)
    setIsGenerating(false)

    toast.success('Слова успешно сгенерированы!', {
      description: `Создано ${words.length} уникальных слов`,
      icon: <Sparkles className="w-4 h-4" />,
    })
  }

  const handleCopyAll = () => {
    const text = generatedWords.map(w => w.word).join('\n')
    navigator.clipboard.writeText(text)
    toast.success('Все слова скопированы!', {
      description: `Скопировано ${generatedWords.length} слов в буфер обмена`,
    })
  }

  const handleExport = () => {
    const data = {
      words: generatedWords.map(w => w.word),
      settings,
      generatedAt: new Date().toISOString()
    }

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `generated-words-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)

    toast.success('Файл экспортирован!', {
      description: 'Данные сохранены в формате JSON',
    })
  }

  const handleExportFavorites = () => {
    const favoriteWords = generatedWords.filter(w => favorites.has(w.id))
    const data = {
      words: favoriteWords.map(w => w.word),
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
      description: `Сохранено ${favoriteWords.length} избранных слов`,
    })
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Настройки генерации */}
      <Card className="border-0 shadow-2xl bg-white/60 dark:bg-slate-800/60 backdrop-blur-3xl backdrop-saturate-150 hover:shadow-3xl transition-all duration-500 overflow-hidden relative group border border-white/20 dark:border-slate-700/50">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
        <CardHeader className="pb-6 relative z-10">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
              <Shuffle className="w-5 h-5 text-white" />
            </div>
            <div>
              <CardTitle className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-400 dark:via-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
                Настройки генерации
              </CardTitle>
              <CardDescription className="text-slate-600 dark:text-slate-400 font-medium">
                Настройте параметры для создания несуществующих слов
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label htmlFor="minLength" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Минимальная длина
                </label>
                <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium">
                  {settings.minLength} симв.
                </span>
              </div>
              <Slider
                id="minLength"
                min={2}
                max={15}
                step={1}
                value={settings.minLength}
                onValueChange={(value) =>
                  setSettings(prev => ({
                    ...prev,
                    minLength: value,
                    maxLength: Math.max(value, prev.maxLength)
                  }))
                }
                className="w-full"
              />
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label htmlFor="maxLength" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Максимальная длина
                </label>
                <span className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-full text-sm font-medium">
                  {settings.maxLength} симв.
                </span>
              </div>
              <Slider
                id="maxLength"
                min={2}
                max={20}
                step={1}
                value={settings.maxLength}
                onValueChange={(value) =>
                  setSettings(prev => ({
                    ...prev,
                    maxLength: value,
                    minLength: Math.min(value, prev.minLength)
                  }))
                }
                className="w-full"
              />
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label htmlFor="count" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Количество слов
              </label>
              <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full text-sm font-medium">
                {settings.count} слов
              </span>
            </div>
            <Slider
              id="count"
              min={1}
              max={100}
              step={1}
              value={settings.count}
              onValueChange={(value) =>
                setSettings(prev => ({
                  ...prev,
                  count: value
                }))
              }
              className="w-full"
            />
          </div>
          
          <div className="flex items-center space-x-3 p-4 bg-slate-50 dark:bg-slate-700/30 rounded-xl">
            <input
              type="checkbox"
              id="allowClosedSyllables"
              checked={settings.allowClosedSyllables}
              onChange={(e) => 
                setSettings(prev => ({ 
                  ...prev, 
                  allowClosedSyllables: e.target.checked
                }))
              }
              className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
            />
            <label htmlFor="allowClosedSyllables" className="text-sm text-slate-700 dark:text-slate-300">
              Разрешить закрытые слоги (слова могут заканчиваться на согласную)
            </label>
          </div>
          
          <Button 
            onClick={handleGenerate} 
            disabled={isGenerating}
            className="w-full h-14 bg-gradient-to-r from-blue-500 via-indigo-600 to-purple-600 hover:from-blue-600 hover:via-indigo-700 hover:to-purple-700 text-white font-bold text-lg shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-[1.03] active:scale-[0.98] relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
            <Shuffle className={`w-6 h-6 mr-3 relative z-10 ${isGenerating ? 'animate-spin' : ''}`} />
            <span className="relative z-10">{isGenerating ? 'Генерирую слова...' : 'Сгенерировать слова'}</span>
          </Button>
        </CardContent>
      </Card>

      {/* Результаты */}
      {generatedWords.length > 0 && (
        <Card className="border-0 shadow-2xl bg-white/60 dark:bg-slate-800/60 backdrop-blur-3xl backdrop-saturate-150 hover:shadow-3xl transition-all duration-500 overflow-hidden relative group animate-slide-up border border-white/20 dark:border-slate-700/50">
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 via-green-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          <CardHeader className="pb-6 relative z-10">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 via-green-600 to-teal-600 rounded-xl flex items-center justify-center shadow-lg animate-pulse">
                  <span className="text-white font-bold text-lg">{generatedWords.length}</span>
                </div>
                <div>
                  <CardTitle className="text-2xl font-bold bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 dark:from-emerald-400 dark:via-green-400 dark:to-teal-400 bg-clip-text text-transparent">
                    Сгенерированные слова
                  </CardTitle>
                  <CardDescription className="text-slate-600 dark:text-slate-400 font-medium">
                    Создано {generatedWords.length} уникальных слов • {Array.from(favorites).filter(id => generatedWords.some(w => w.id === id)).length} в избранном
                  </CardDescription>
                </div>
              </div>
              <div className="flex space-x-3">
                <Button onClick={handleCopyAll} className="bg-gradient-to-r from-slate-100 to-slate-200 hover:from-slate-200 hover:to-slate-300 dark:from-slate-700 dark:to-slate-600 dark:hover:from-slate-600 dark:hover:to-slate-500 text-slate-700 dark:text-slate-300 border-0 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                  <Copy className="w-4 h-4 mr-2" />
                  Копировать
                </Button>
                <Button onClick={handleExport} className="bg-gradient-to-r from-blue-100 to-indigo-200 hover:from-blue-200 hover:to-indigo-300 dark:from-blue-900/30 dark:to-indigo-900/30 dark:hover:from-blue-800/40 dark:hover:to-indigo-800/40 text-blue-700 dark:text-blue-300 border-0 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                  <Download className="w-4 h-4 mr-2" />
                  Экспорт
                </Button>
                {Array.from(favorites).filter(id => generatedWords.some(w => w.id === id)).length > 0 && (
                  <Button onClick={handleExportFavorites} className="bg-gradient-to-r from-yellow-100 to-amber-200 hover:from-yellow-200 hover:to-amber-300 dark:from-yellow-900/30 dark:to-amber-900/30 dark:hover:from-yellow-800/40 dark:hover:to-amber-800/40 text-yellow-700 dark:text-yellow-300 border-0 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                  <Star className="w-4 h-4 mr-2" />
                  Экспорт избранного
                </Button>
                )}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4">
              {generatedWords.map((word) => {
                const isFavorite = favorites.has(word.id)
                return (
                  <div
                    key={word.id}
                    className="group/card relative p-4 md:p-5 bg-white/80 dark:bg-slate-700/80 backdrop-blur-xl rounded-2xl border-2 border-slate-200/50 dark:border-slate-600/50 hover:border-blue-400/50 dark:hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-500/20 dark:hover:shadow-blue-500/30 hover:scale-105 md:hover:scale-110 transition-all duration-300 overflow-hidden animate-scale-in"
                    style={{ animationDelay: `${generatedWords.indexOf(word) * 20}ms` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-indigo-500/0 to-purple-500/0 group-hover/card:from-blue-500/10 group-hover/card:via-indigo-500/10 group-hover/card:to-purple-500/10 transition-all duration-500"></div>
                    <div className="text-center relative z-10">
                      <div className="font-mono text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-slate-800 to-slate-600 dark:from-slate-100 dark:to-slate-300 group-hover/card:from-blue-600 group-hover/card:to-indigo-600 dark:group-hover/card:from-blue-400 dark:group-hover/card:to-indigo-400 mb-2 transition-all duration-300">
                        {word.word}
                      </div>
                      <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 bg-slate-100/50 dark:bg-slate-600/50 px-2 py-1 rounded-full inline-block">
                        {word.length} симв.
                      </div>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleFavorite(word.id)
                      }}
                      className="absolute top-2 left-2 transition-all duration-300 transform hover:scale-125 z-20"
                      title={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
                    >
                      <div className={`rounded-full p-1.5 shadow-lg ${isFavorite ? 'bg-yellow-500 dark:bg-yellow-600' : 'bg-slate-300 dark:bg-slate-600 opacity-50 group-hover/card:opacity-100'}`}>
                        <Star className={`w-3 h-3 ${isFavorite ? 'text-white fill-white' : 'text-slate-600 dark:text-slate-300'}`} />
                      </div>
                    </button>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(word.word)
                        toast.success('Слово скопировано!', {
                          description: word.word,
                        })
                      }}
                      className="absolute top-2 right-2 opacity-0 group-hover/card:opacity-100 transition-all duration-300 transform group-hover/card:scale-125 z-20"
                      title="Копировать"
                    >
                      <div className="bg-blue-500 dark:bg-blue-600 rounded-full p-1.5 shadow-lg">
                        <Copy className="w-3 h-3 text-white" />
                      </div>
                    </button>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
