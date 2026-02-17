'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { GeneratedWord, GenerationSettings, WordHistory } from '@/types'
import { Search, Trash2, Download, Copy } from 'lucide-react'
import { toast } from 'sonner'

interface HistoryPanelProps {
  newWords?: GeneratedWord[]
  newSettings?: GenerationSettings
}

export function HistoryPanel({ newWords, newSettings }: HistoryPanelProps) {
  const [history, setHistory] = useState<WordHistory[]>([])
  const [searchTerm, setSearchTerm] = useState('')

  // Загружаем историю из localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('wordHistory')
    if (savedHistory) {
      const parsed = JSON.parse(savedHistory)
      setHistory(parsed.map((item: any) => ({
        ...item,
        createdAt: new Date(item.createdAt),
        words: item.words.map((w: any) => ({
          ...w,
          createdAt: new Date(w.createdAt)
        }))
      })))
    }
  }, [])

  // Сохраняем историю в localStorage
  useEffect(() => {
    if (history.length > 0) {
      localStorage.setItem('wordHistory', JSON.stringify(history))
    }
  }, [history])

  // Добавляем новые слова в историю
  useEffect(() => {
    if (newWords && newWords.length > 0 && newSettings) {
      const newHistoryItem: WordHistory = {
        id: `history-${Date.now()}`,
        words: newWords,
        settings: newSettings,
        createdAt: new Date()
      }
      
      setHistory(prev => [newHistoryItem, ...prev].slice(0, 50)) // Храним только последние 50
    }
  }, [newWords, newSettings])

  const clearHistory = () => {
    setHistory([])
    localStorage.removeItem('wordHistory')
    toast.success('История очищена!', {
      description: 'Все записи были удалены',
    })
  }

  const exportHistory = () => {
    const data = {
      history: history.map(item => ({
        words: item.words.map(w => w.word),
        settings: item.settings,
        createdAt: item.createdAt.toISOString()
      })),
      exportedAt: new Date().toISOString()
    }

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `word-history-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)

    toast.success('История экспортирована!', {
      description: `Сохранено ${history.length} записей`,
    })
  }

  // Фильтрация истории по поисковому запросу
  const filteredHistory = history.filter(item =>
    item.words.some(word => 
      word.word.toLowerCase().includes(searchTerm.toLowerCase())
    )
  )

  return (
    <Card className="border-0 shadow-2xl bg-white/60 dark:bg-slate-800/60 backdrop-blur-3xl backdrop-saturate-150 hover:shadow-3xl transition-all duration-500 overflow-hidden relative group animate-slide-up border border-white/20 dark:border-slate-700/50">
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-pink-500/5 to-rose-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
      <CardHeader className="pb-6 relative z-10">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 via-pink-600 to-rose-600 rounded-xl flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
              <Search className="w-5 h-5 text-white" />
            </div>
            <div>
              <CardTitle className="text-2xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 dark:from-purple-400 dark:via-pink-400 dark:to-rose-400 bg-clip-text text-transparent">
                История генерации
              </CardTitle>
              <CardDescription className="text-slate-600 dark:text-slate-400 font-medium">
                Сохраненные результаты генерации слов
              </CardDescription>
            </div>
          </div>
          <div className="flex space-x-3">
            <Button onClick={exportHistory} disabled={history.length === 0} className="bg-gradient-to-r from-blue-100 to-indigo-200 hover:from-blue-200 hover:to-indigo-300 dark:from-blue-900/30 dark:to-indigo-900/30 dark:hover:from-blue-800/40 dark:hover:to-indigo-800/40 text-blue-700 dark:text-blue-300 border-0 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none">
              <Download className="w-4 h-4 mr-2" />
              Экспорт
            </Button>
            <Button onClick={clearHistory} disabled={history.length === 0} className="bg-gradient-to-r from-red-100 to-rose-200 hover:from-red-200 hover:to-rose-300 dark:from-red-900/30 dark:to-rose-900/30 dark:hover:from-red-800/40 dark:hover:to-rose-800/40 text-red-700 dark:text-red-300 border-0 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none">
              <Trash2 className="w-4 h-4 mr-2" />
              Очистить
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Поиск */}
        {history.length > 0 && (
          <div className="relative group/search">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 group-hover/search:text-blue-500 dark:group-hover/search:text-blue-400 w-5 h-5 transition-colors duration-300" />
            <Input
              placeholder="Поиск по словам..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 bg-white/80 dark:bg-slate-700/80 border-2 border-slate-200 dark:border-slate-600 focus:border-blue-400 dark:focus:border-blue-500 h-14 text-base shadow-md hover:shadow-lg transition-all duration-300"
            />
          </div>
        )}

        {/* Список истории */}
        {filteredHistory.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-slate-400" />
            </div>
            <p className="text-slate-500 dark:text-slate-400 text-lg">
              {searchTerm ? 'Ничего не найдено' : 'История пуста'}
            </p>
            <p className="text-slate-400 dark:text-slate-500 text-sm mt-2">
              {searchTerm ? 'Попробуйте изменить поисковый запрос' : 'Сгенерируйте первые слова'}
            </p>
          </div>
        ) : (
          <div className="space-y-6 max-h-96 overflow-y-auto custom-scrollbar">
            {filteredHistory.map((item, index) => (
              <div key={item.id} className="group/history relative p-4 md:p-6 bg-white/80 dark:bg-slate-700/80 backdrop-blur-xl rounded-2xl border-2 border-slate-200/50 dark:border-slate-600/50 hover:border-purple-400/50 dark:hover:border-purple-500/50 hover:shadow-2xl hover:shadow-purple-500/20 dark:hover:shadow-purple-500/30 transition-all duration-300 overflow-hidden animate-scale-in" style={{ animationDelay: `${index * 50}ms` }}>
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 via-pink-500/0 to-rose-500/0 group-hover/history:from-purple-500/5 group-hover/history:via-pink-500/5 group-hover/history:to-rose-500/5 transition-all duration-500"></div>
                <div className="flex items-center justify-between mb-4 relative z-10">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg transform group-hover/history:scale-110 group-hover/history:rotate-12 transition-all duration-300">
                      <span className="text-white font-bold text-base">{index + 1}</span>
                    </div>
                    <div>
                      <div className="text-base font-bold text-slate-700 dark:text-slate-300">
                        {item.createdAt.toLocaleDateString('ru-RU', { 
                          day: 'numeric', 
                          month: 'long',
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </div>
                      <div className="text-sm font-medium text-slate-500 dark:text-slate-400">
                        {item.words.length} слов • {item.settings.minLength}-{item.settings.maxLength} символов
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 md:gap-3 relative z-10">
                  {item.words.map((word) => (
                    <div
                      key={word.id}
                      className="group/word relative p-2 md:p-3 bg-white/80 dark:bg-slate-600/80 backdrop-blur-xl rounded-xl text-center font-mono text-xs md:text-sm hover:shadow-xl hover:shadow-blue-500/20 dark:hover:shadow-blue-500/30 hover:scale-110 transition-all duration-300 cursor-pointer border-2 border-slate-100 dark:border-slate-500 hover:border-blue-400 dark:hover:border-blue-500 overflow-hidden"
                      onClick={() => {
                        navigator.clipboard.writeText(word.word)
                        toast.success('Слово скопировано!', {
                          description: word.word,
                        })
                      }}
                      title="Нажмите, чтобы скопировать"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-indigo-500/0 group-hover/word:from-blue-500/10 group-hover/word:to-indigo-500/10 transition-all duration-300"></div>
                      <div className="text-slate-800 dark:text-slate-200 font-bold relative z-10">
                        {word.word}
                      </div>
                      <div className="absolute top-1 right-1 opacity-0 group-hover/word:opacity-100 transition-all duration-300 transform group-hover/word:scale-125">
                        <div className="bg-blue-500 dark:bg-blue-600 rounded-full p-1 shadow-lg">
                          <Copy className="w-2.5 h-2.5 text-white" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
