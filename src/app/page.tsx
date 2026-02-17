'use client'

import { useState } from 'react'
import { WordGenerator } from '@/components/WordGenerator'
import { HistoryPanel } from '@/components/HistoryPanel'
import { FavoritesPanel } from '@/components/FavoritesPanel'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { GeneratedWord, GenerationSettings } from '@/types'
import { History, Star, Sparkles } from 'lucide-react'

export default function HomePage() {
  const [currentWords, setCurrentWords] = useState<GeneratedWord[]>([])
  const [currentSettings, setCurrentSettings] = useState<GenerationSettings>()

  const handleWordsGenerated = (words: GeneratedWord[], settings: GenerationSettings) => {
    setCurrentWords(words)
    setCurrentSettings(settings)
  }

  return (
    <div className="space-y-8">
      {/* Основной генератор */}
      <WordGenerator onWordsGenerated={handleWordsGenerated} />

      {/* Вкладки с историей и избранным */}
      <Tabs defaultValue="history" className="w-full">
        <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto">
          <TabsTrigger value="history" className="flex items-center space-x-2">
            <History className="w-4 h-4" />
            <span>История</span>
          </TabsTrigger>
          <TabsTrigger value="favorites" className="flex items-center space-x-2">
            <Star className="w-4 h-4" />
            <span>Избранное</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="history" className="animate-fade-in">
          <HistoryPanel
            newWords={currentWords}
            newSettings={currentSettings}
          />
        </TabsContent>

        <TabsContent value="favorites" className="animate-fade-in">
          <FavoritesPanel />
        </TabsContent>
      </Tabs>
    </div>
  )
}