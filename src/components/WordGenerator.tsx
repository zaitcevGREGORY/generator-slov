'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { generateWords, DEFAULT_SETTINGS } from '@/lib/wordGenerator'
import { GeneratedWord, GenerationSettings } from '@/types'
import { Shuffle, Download, Copy } from 'lucide-react'

interface WordGeneratorProps {
  onWordsGenerated: (words: GeneratedWord[], settings: GenerationSettings) => void
}

export function WordGenerator({ onWordsGenerated }: WordGeneratorProps) {
  const [settings, setSettings] = useState<GenerationSettings>(DEFAULT_SETTINGS)
  const [generatedWords, setGeneratedWords] = useState<GeneratedWord[]>([])
  const [isGenerating, setIsGenerating] = useState(false)

  const handleGenerate = async () => {
    setIsGenerating(true)
    
    // Имитируем небольшую задержку для UX
    await new Promise(resolve => setTimeout(resolve, 300))
    
    const words = generateWords(settings)
    setGeneratedWords(words)
    onWordsGenerated(words, settings)
    setIsGenerating(false)
  }

  const handleCopyAll = () => {
    const text = generatedWords.map(w => w.word).join('\n')
    navigator.clipboard.writeText(text)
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
  }

  return (
    <div className="space-y-8">
      {/* Настройки генерации */}
      <Card className="border-0 shadow-xl bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl">
        <CardHeader className="pb-6">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
              <Shuffle className="w-4 h-4 text-white" />
            </div>
            <div>
              <CardTitle className="text-xl bg-gradient-to-r from-slate-800 to-slate-600 dark:from-slate-100 dark:to-slate-300 bg-clip-text text-transparent">
                Настройки генерации
              </CardTitle>
              <CardDescription className="text-slate-600 dark:text-slate-400">
                Настройте параметры для создания несуществующих слов
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="minLength" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Минимальная длина
                </Label>
                <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium">
                  {settings.minLength} симв.
                </span>
              </div>
              <Slider
                id="minLength"
                min={2}
                max={15}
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
                <Label htmlFor="maxLength" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Максимальная длина
                </Label>
                <span className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-full text-sm font-medium">
                  {settings.maxLength} симв.
                </span>
              </div>
              <Slider
                id="maxLength"
                min={2}
                max={20}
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
            <Label htmlFor="count" className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Количество слов
            </Label>
            <Input
              id="count"
              type="number"
              min={1}
              max={100}
              value={settings.count}
              onChange={(e) => 
                setSettings(prev => ({ 
                  ...prev, 
                  count: Math.max(1, Math.min(100, parseInt(e.target.value) || 1))
                }))
              }
              className="bg-white/50 dark:bg-slate-700/50 border-slate-200 dark:border-slate-600"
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
            <Label htmlFor="allowClosedSyllables" className="text-sm text-slate-700 dark:text-slate-300">
              Разрешить закрытые слоги (слова могут заканчиваться на согласную)
            </Label>
          </div>
          
          <Button 
            onClick={handleGenerate} 
            disabled={isGenerating}
            className="w-full h-12 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-medium shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-[1.02]"
          >
            <Shuffle className="w-5 h-5 mr-3" />
            {isGenerating ? 'Генерирую слова...' : 'Сгенерировать слова'}
          </Button>
        </CardContent>
      </Card>

      {/* Результаты */}
      {generatedWords.length > 0 && (
        <Card className="border-0 shadow-xl bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl">
          <CardHeader className="pb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">{generatedWords.length}</span>
                </div>
                <div>
                  <CardTitle className="text-xl bg-gradient-to-r from-slate-800 to-slate-600 dark:from-slate-100 dark:to-slate-300 bg-clip-text text-transparent">
                    Сгенерированные слова
                  </CardTitle>
                  <CardDescription className="text-slate-600 dark:text-slate-400">
                    Создано {generatedWords.length} уникальных слов
                  </CardDescription>
                </div>
              </div>
              <div className="flex space-x-3">
                <Button onClick={handleCopyAll} className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 border-0">
                  <Copy className="w-4 h-4 mr-2" />
                  Копировать
                </Button>
                <Button onClick={handleExport} className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 border-0">
                  <Download className="w-4 h-4 mr-2" />
                  Экспорт
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {generatedWords.map((word, index) => (
                <div
                  key={word.id}
                  className="group relative p-4 bg-gradient-to-br from-white to-slate-50 dark:from-slate-700 dark:to-slate-800 rounded-xl border border-slate-200 dark:border-slate-600 hover:shadow-lg hover:scale-105 transition-all duration-200 cursor-pointer"
                  onClick={() => navigator.clipboard.writeText(word.word)}
                  title="Нажмите, чтобы скопировать"
                >
                  <div className="text-center">
                    <div className="font-mono text-lg font-medium text-slate-800 dark:text-slate-200 mb-2">
                      {word.word}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {word.length} символов
                    </div>
                  </div>
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Copy className="w-3 h-3 text-slate-400" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}