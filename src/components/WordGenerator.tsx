'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { WordGenerationSettings } from '@/types';
import { generateRussianWords } from '@/lib/wordGenerator';

interface WordGeneratorProps {
 onWordsGenerated: (words: string[]) => void;
}

export default function WordGenerator({ onWordsGenerated }: WordGeneratorProps) {
  const [settings, setSettings] = useState<WordGenerationSettings>({
    minLength: 3,
    maxLength: 8,
    count: 10
  });
  const [generatedWords, setGeneratedWords] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    try {
      const words = generateRussianWords(settings);
      setGeneratedWords(words);
      onWordsGenerated(words);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSettingChange = (key: keyof WordGenerationSettings, value: number) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Генератор несуществующих слов</CardTitle>
        <CardDescription>
          Создавайте уникальные слова, которые звучат как настоящие русские слова, но не имеют значения в реальности
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="minLength">Минимальная длина слова</Label>
              <div className="flex items-center space-x-2">
                <Slider
                  id="minLength"
                  min={2}
                  max={10}
                  step={1}
                  value={[settings.minLength]}
                  onValueChange={(value) => handleSettingChange('minLength', value[0])}
                  className="w-full"
                />
                <Input
                  type="number"
                  min={2}
                  max={10}
                  value={settings.minLength}
                  onChange={(e) => handleSettingChange('minLength', parseInt(e.target.value))}
                  className="w-20"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="maxLength">Максимальная длина слова</Label>
              <div className="flex items-center space-x-2">
                <Slider
                  id="maxLength"
                  min={2}
                  max={15}
                  step={1}
                  value={[settings.maxLength]}
                  onValueChange={(value) => handleSettingChange('maxLength', value[0])}
                  className="w-full"
                />
                <Input
                  type="number"
                  min={2}
                  max={15}
                  value={settings.maxLength}
                  onChange={(e) => handleSettingChange('maxLength', parseInt(e.target.value))}
                  className="w-20"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="count">Количество слов для генерации</Label>
              <div className="flex items-center space-x-2">
                <Slider
                  id="count"
                  min={1}
                  max={50}
                  step={1}
                  value={[settings.count]}
                  onValueChange={(value) => handleSettingChange('count', value[0])}
                  className="w-full"
                />
                <Input
                  type="number"
                  min={1}
                  max={50}
                  value={settings.count}
                  onChange={(e) => handleSettingChange('count', parseInt(e.target.value))}
                  className="w-20"
                />
              </div>
            </div>

            <Button 
              onClick={handleGenerate} 
              disabled={isGenerating}
              className="w-full"
            >
              {isGenerating ? 'Генерация...' : 'Сгенерировать слова'}
            </Button>
          </div>

          <div className="space-y-2">
            <Label>Результаты генерации</Label>
            <Textarea
              value={generatedWords.join('\n')}
              readOnly
              placeholder="Здесь появятся сгенерированные слова..."
              className="min-h-[200px] font-mono text-sm"
            />
            {generatedWords.length > 0 && (
              <Button 
                variant="outline" 
                onClick={() => navigator.clipboard.writeText(generatedWords.join('\n'))}
                className="w-full"
              >
                Копировать в буфер обмена
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}