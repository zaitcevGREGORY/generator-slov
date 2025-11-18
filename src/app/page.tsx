'use client';

import { useState } from 'react';
import WordGenerator from '@/components/WordGenerator';

export default function Home() {
  const [generatedWords, setGeneratedWords] = useState<string[]>([]);

  return (
    <main className="container mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold text-center mb-8">Генератор несуществующих слов</h1>
      <p className="text-center text-muted-foreground mb-10">
        Создавайте уникальные слова, которые звучат как настоящие русские слова, но не имеют значения в реальности
      </p>
      
      <WordGenerator onWordsGenerated={setGeneratedWords} />
      
      {generatedWords.length > 0 && (
        <div className="mt-10">
          <h2 className="text-2xl font-semibold mb-4">Сгенерированные слова</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {generatedWords.map((word, index) => (
              <div 
                key={index} 
                className="p-3 bg-secondary rounded-md text-center font-medium hover:bg-secondary/80 transition-colors"
              >
                {word}
              </div>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}