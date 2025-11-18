'use client';

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { WordHistory, GeneratedWord } from '@/types';

interface HistoryPanelProps {
  words: GeneratedWord[];
}

export default function HistoryPanel({ words }: HistoryPanelProps) {
  const [histories, setHistories] = useState<WordHistory[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredHistories, setFilteredHistories] = useState<WordHistory[]>([]);

  // Загружаем историю из localStorage при монтировании компонента
  useEffect(() => {
    const savedHistories = localStorage.getItem('wordHistories');
    if (savedHistories) {
      try {
        const parsedHistories = JSON.parse(savedHistories);
        // Преобразуем даты из строк в объекты Date
        const historiesWithDates = parsedHistories.map((history: any) => ({
          ...history,
          createdAt: new Date(history.createdAt),
          updatedAt: new Date(history.updatedAt),
          words: history.words.map((word: any) => ({
            ...word,
            timestamp: new Date(word.timestamp)
          }))
        }));
        setHistories(historiesWithDates);
      } catch (error) {
        console.error('Ошибка при загрузке истории:', error);
      }
    }
  }, []);

  // Фильтруем историю по поисковому запросу
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredHistories(histories);
    } else {
      const filtered = histories.filter(history => 
        history.words.some(word => 
          word.word.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
      setFilteredHistories(filtered);
    }
 }, [searchTerm, histories]);

  // Сохраняем новое слово в историю
  useEffect(() => {
    if (words.length > 0) {
      const newHistory: WordHistory = {
        id: Date.now().toString(),
        words: words,
        createdAt: new Date(),
        updatedAt: new Date()
      };

      const updatedHistories = [newHistory, ...histories];
      setHistories(updatedHistories);
      
      // Сохраняем в localStorage
      localStorage.setItem('wordHistories', JSON.stringify(updatedHistories));
    }
  }, [words]);

  const exportHistory = () => {
    const dataStr = JSON.stringify(histories, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `word-history-${new Date().toISOString().slice(0, 10)}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>История генерации</CardTitle>
        <CardDescription>
          Просматривайте и управляйте ранее сгенерированными словами
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex space-x-2">
            <Input
              placeholder="Поиск по истории..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-sm"
            />
            <Button onClick={exportHistory}>
              Экспортировать
            </Button>
          </div>

          {filteredHistories.length === 0 ? (
            <p className="text-center text-muted-foreground py-4">
              История пуста. Сгенерируйте слова, чтобы они появились здесь.
            </p>
          ) : (
            <div className="space-y-4 max-h-[500px] overflow-y-auto">
              {filteredHistories.map((history) => (
                <div key={history.id} className="border rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-medium">
                      {history.words.length} слов(а) • {history.createdAt.toLocaleString('ru-RU')}
                    </h3>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
                    {history.words.map((word, index) => (
                      <div 
                        key={index} 
                        className="p-2 bg-secondary rounded text-center text-sm"
                      >
                        {word.word}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}