'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { GeneratedWord, GenerationSettings, WordHistory } from '@/types'
import { Search, Trash2, Download, Copy } from 'lucide-react'
import { supabase } from '@/lib/supabase'

interface HistoryPanelProps {
  newWords?: GeneratedWord[]
  newSettings?: GenerationSettings
}

export function HistoryPanel({ newWords, newSettings }: HistoryPanelProps) {
  const [history, setHistory] = useState<WordHistory[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  // Добавляем новые слова в историю
  useEffect(() => {
    if (newWords && newWords.length > 0 && newSettings) {
      const newHistoryItem: WordHistory = {
        id: `history-${Date.now()}`,
        words: newWords,
        settings: newSettings,
        createdAt: new Date()
      }
      
      setHistory(prev => [newHistoryItem, ...prev])
      saveToSupabase(newHistoryItem)
    }
  }, [newWords, newSettings])

  // Загружаем историю из Supabase
  useEffect(() => {
    loadHistory()
  }, [])

  const saveToSupabase = async (historyItem: WordHistory) => {
    if (!supabase) {
      console.log('Supabase не настроен, сохранение пропущено')
      return
    }
    
    try {
      const { error } = await supabase
        .from('word_history')
        .insert({
          words: historyItem.words.map(w => w.word),
          settings: historyItem.settings,
          created_at: historyItem.createdAt.toISOString()
        })
      
      if (error) {
        console.error('Ошибка сохранения в Supabase:', error)
      }
    } catch (error) {
      console.error('Ошибка подключения к Supabase:', error)
    }
  }

  const loadHistory = async () => {
    if (!supabase) {
      console.log('Supabase не настроен, загрузка истории пропущена')
      setIsLoading(false)
      return
    }
    
    setIsLoading(true)
    try {
      const { data, error } = await supabase
        .from('word_history')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50)

      if (error) {
        console.error('Ошибка загрузки истории:', error)
        return
      }

      if (data) {
        const historyItems: WordHistory[] = data.map(item => ({
          id: item.id,
          words: item.words.map((word: string, index: number) => ({
            id: `${item.id}-${index}`,
            word,
            length: word.length,
            createdAt: new Date(item.created_at)
          })),
          settings: item.settings,
          createdAt: new Date(item.created_at)
        }))
        
        setHistory(historyItems)
      }
    } catch (error) {
      console.error('Ошибка подключения к Supabase:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const clearHistory = () => {
    setHistory([])
    // Очищаем также в Supabase (опционально)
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
  }

  // Фильтрация истории по поисковому запросу
  const filteredHistory = history.filter(item =>
    item.words.some(word => 
      word.word.toLowerCase().includes(searchTerm.toLowerCase())
    )
  )

  return (
    <Card className="border-0 shadow-xl bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl">
      <CardHeader className="pb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center">
              <Search className="w-4 h-4 text-white" />
            </div>
            <div>
              <CardTitle className="text-xl bg-gradient-to-r from-slate-800 to-slate-600 dark:from-slate-100 dark:to-slate-300 bg-clip-text text-transparent">
                История генерации
              </CardTitle>
              <CardDescription className="text-slate-600 dark:text-slate-400">
                Сохраненные результаты генерации слов
              </CardDescription>
            </div>
          </div>
          <div className="flex space-x-3">
            <Button onClick={exportHistory} className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 border-0">
              <Download className="w-4 h-4 mr-2" />
              Экспорт
            </Button>
            <Button onClick={clearHistory} className="bg-red-100 hover:bg-red-200 dark:bg-red-900/30 dark:hover:bg-red-900/50 text-red-700 dark:text-red-300 border-0">
              <Trash2 className="w-4 h-4 mr-2" />
              Очистить
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Поиск */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
          <Input
            placeholder="Поиск по словам..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-12 bg-white/50 dark:bg-slate-700/50 border-slate-200 dark:border-slate-600 h-12"
          />
        </div>

        {/* Список истории */}
        {isLoading ? (
          <div className="text-center py-12">
            <div className="inline-flex items-center space-x-2 text-slate-500 dark:text-slate-400">
              <div className="w-4 h-4 border-2 border-slate-300 border-t-blue-500 rounded-full animate-spin"></div>
              <span>Загрузка истории...</span>
            </div>
          </div>
        ) : filteredHistory.length === 0 ? (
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
          <div className="space-y-6 max-h-96 overflow-y-auto">
            {filteredHistory.map((item, index) => (
              <div key={item.id} className="group relative p-6 bg-gradient-to-br from-white to-slate-50 dark:from-slate-700 dark:to-slate-800 rounded-xl border border-slate-200 dark:border-slate-600 hover:shadow-lg transition-all duration-200">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold text-sm">{index + 1}</span>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        {item.createdAt.toLocaleDateString('ru-RU', { 
                          day: 'numeric', 
                          month: 'long',
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {item.words.length} слов • {item.settings.minLength}-{item.settings.maxLength} символов
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                  {item.words.map((word) => (
                    <div
                      key={word.id}
                      className="group/word relative p-3 bg-white dark:bg-slate-600 rounded-lg text-center font-mono text-sm hover:shadow-md hover:scale-105 transition-all duration-200 cursor-pointer border border-slate-100 dark:border-slate-500"
                      onClick={() => navigator.clipboard.writeText(word.word)}
                      title="Нажмите, чтобы скопировать"
                    >
                      <div className="text-slate-800 dark:text-slate-200 font-medium">
                        {word.word}
                      </div>
                      <div className="absolute top-1 right-1 opacity-0 group-hover/word:opacity-100 transition-opacity">
                        <Copy className="w-3 h-3 text-slate-400" />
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