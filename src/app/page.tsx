'use client'

import { useState } from 'react'
import { WordGenerator } from '@/components/WordGenerator'
import { HistoryPanel } from '@/components/HistoryPanel'
import { GeneratedWord, GenerationSettings } from '@/types'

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
      
      {/* Панель истории */}
      <HistoryPanel 
        newWords={currentWords} 
        newSettings={currentSettings}
      />
    </div>
  )
}