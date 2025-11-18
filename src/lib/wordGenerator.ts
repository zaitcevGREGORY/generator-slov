import { WordGenerationSettings } from '@/types';

// Основные фонетические правила для русского языка
const CONSONANTS = ['б', 'в', 'г', 'д', 'ж', 'з', 'й', 'к', 'л', 'м', 'н', 'п', 'р', 'с', 'т', 'ф', 'х', 'ц', 'ч', 'ш', 'щ'];
const VOWELS = ['а', 'е', 'ё', 'и', 'о', 'у', 'ы', 'э', 'ю', 'я'];
const SOFT_CONSONANTS = ['ч', 'щ', 'й', 'ш'];
const HARD_VOWELS = ['а', 'о', 'у', 'э', 'ы'];
const SOFT_VOWELS = ['е', 'ё', 'и', 'ю', 'я'];

export class RussianWordGenerator {
  private settings: WordGenerationSettings;

  constructor(settings: WordGenerationSettings) {
    this.settings = settings;
  }

  /**
   * Генерирует одно несуществующее русское слово по фонетическим правилам
   */
  public generateWord(): string {
    const length = Math.floor(Math.random() * (this.settings.maxLength - this.settings.minLength + 1)) + this.settings.minLength;
    let word = '';
    
    // Определяем, начинается ли слово с гласной или согласной
    const startsWithVowel = Math.random() > 0.5;
    
    for (let i = 0; i < length; i++) {
      if ((i === 0 && startsWithVowel) || (i > 0 && word[i - 1] && VOWELS.includes(word[i - 1]))) {
        // После гласной обычно идет согласная
        word += this.getRandomConsonant();
      } else {
        // После согласной может идти гласная или согласная (ограниченно)
        if (i === length - 1 || Math.random() > 0.3) {
          // С вероятностью 70% добавляем гласную
          word += this.getRandomVowel();
        } else {
          // Иначе добавляем согласную (но не в конце слова)
          if (i < length - 1) {
            word += this.getRandomConsonant();
          } else {
            // Если мы в конце слова и добавили согласную, добавим гласную
            word += this.getRandomVowel();
          }
        }
      }
    }
    
    // Применяем фонетические правила
    word = this.applyPhoneticRules(word);
    
    return word.charAt(0).toUpperCase() + word.slice(1);
  }

  /**
   * Генерирует несколько несуществующих русских слов
   */
  public generateWords(): string[] {
    const words: string[] = [];
    for (let i = 0; i < this.settings.count; i++) {
      words.push(this.generateWord());
    }
    return words;
  }

 private getRandomConsonant(): string {
    return CONSONANTS[Math.floor(Math.random() * CONSONANTS.length)];
  }

 private getRandomVowel(): string {
    return VOWELS[Math.floor(Math.random() * VOWELS.length)];
  }

  /**
   * Применяет фонетические правила к сгенерированному слову
   */
  private applyPhoneticRules(word: string): string {
    // Правило: избегать слишком длинных последовательностей согласных
    word = this.limitConsonantClusters(word);
    
    // Правило: избегать слишком длинных последовательностей гласных
    word = this.limitVowelClusters(word);
    
    // Правило: избегать определенных сочетаний, которые не встречаются в русском языке
    word = this.avoidForbiddenCombinations(word);
    
    return word;
  }

  /**
   * Ограничивает количество подряд идущих согласных
   */
  private limitConsonantClusters(word: string): string {
    const result: string[] = [];
    let consonantCount = 0;
    
    for (let i = 0; i < word.length; i++) {
      const char = word[i];
      
      if (CONSONANTS.includes(char)) {
        consonantCount++;
        // Не позволяем более 2 согласных подряд
        if (consonantCount > 2) {
          // Добавляем гласную для разрыва
          result.push(this.getRandomVowel());
          consonantCount = 1;
        }
      } else {
        consonantCount = 0;
      }
      
      result.push(char);
    }
    
    return result.join('');
  }

  /**
   * Ограничивает количество подряд идущих гласных
   */
  private limitVowelClusters(word: string): string {
    const result: string[] = [];
    let vowelCount = 0;
    
    for (let i = 0; i < word.length; i++) {
      const char = word[i];
      
      if (VOWELS.includes(char)) {
        vowelCount++;
        // Не позволяем более 2 гласных подряд
        if (vowelCount > 2) {
          // Добавляем согласную для разрыва
          result.push(this.getRandomConsonant());
          vowelCount = 1;
        }
      } else {
        vowelCount = 0;
      }
      
      result.push(char);
    }
    
    return result.join('');
  }

 /**
   * Избегает запрещенных сочетаний букв
   */
  private avoidForbiddenCombinations(word: string): string {
    // Определенные сочетания, которые не встречаются в русском языке
    const forbiddenPairs = [
      'жц', 'шц', 'цч', 'щч', 'жщ', 'шщ', 'йй', 'чч', 'шш', 'цц', 'щщ'
    ];
    
    let result = word;
    
    for (const pair of forbiddenPairs) {
      if (result.includes(pair)) {
        // Заменяем запрещенную пару на другую комбинацию
        result = result.replace(new RegExp(pair, 'g'), this.getRandomVowel() + this.getRandomConsonant());
      }
    }
    
    return result;
  }
}

/**
 * Основная функция для генерации слов
 */
export const generateRussianWords = (settings: WordGenerationSettings): string[] => {
  const generator = new RussianWordGenerator(settings);
  return generator.generateWords();
};