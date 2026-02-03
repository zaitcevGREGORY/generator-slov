import { GeneratedWord, GenerationSettings } from '@/types'
import { generateId } from './utils'

// Фонетические правила русского языка
const VOWELS = ['а', 'е', 'и', 'о', 'у', 'ы', 'э', 'ю', 'я']
const CONSONANTS = [
  'б', 'в', 'г', 'д', 'ж', 'з', 'к', 'л', 'м', 'н', 'п', 'р', 'с', 'т', 'ф', 'х', 'ц', 'ч', 'ш', 'щ'
]

// Мягкие согласные
const SOFT_CONSONANTS = ['б', 'в', 'г', 'д', 'з', 'к', 'л', 'м', 'н', 'п', 'р', 'с', 'т', 'ф', 'х']

// Согласные, которые могут стоять в конце слова
const FINAL_CONSONANTS = ['б', 'в', 'г', 'д', 'ж', 'з', 'к', 'л', 'м', 'н', 'п', 'р', 'с', 'т', 'ф', 'х', 'ц', 'ч', 'ш']

// Начальные согласные кластеры
const INITIAL_CLUSTERS = ['бр', 'вр', 'гр', 'др', 'кр', 'пр', 'тр', 'фр', 'хр', 'бл', 'вл', 'гл', 'кл', 'пл', 'сл', 'фл', 'хл']

// Финальные согласные кластеры
const FINAL_CLUSTERS = ['ст', 'нт', 'рт', 'лт', 'кт', 'пт', 'сп', 'ск', 'шк', 'нк', 'рк', 'лк']

function getRandomElement<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)]
}

function shouldUseSoftSign(): boolean {
  return Math.random() < 0.3 // 30% вероятность мягкого знака
}

function generateSyllable(isFirst: boolean = false, isLast: boolean = false): string {
  let syllable = ''
  
  // Начальный согласный или кластер
  if (isFirst && Math.random() < 0.3) {
    syllable += getRandomElement(INITIAL_CLUSTERS)
  } else if (Math.random() < 0.8) {
    syllable += getRandomElement(CONSONANTS)
  }
  
  // Гласный (обязательно в каждом слоге)
  syllable += getRandomElement(VOWELS)
  
  // Конечный согласный
  if (isLast && Math.random() < 0.6) {
    if (Math.random() < 0.2) {
      syllable += getRandomElement(FINAL_CLUSTERS)
    } else {
      const consonant = getRandomElement(FINAL_CONSONANTS)
      syllable += consonant
      
      // Добавляем мягкий знак после мягких согласных
      if (SOFT_CONSONANTS.includes(consonant) && shouldUseSoftSign()) {
        syllable += 'ь'
      }
    }
  } else if (!isLast && Math.random() < 0.4) {
    syllable += getRandomElement(CONSONANTS)
  }
  
  return syllable
}

function generateWord(minLength: number, maxLength: number, allowClosedSyllables: boolean): string {
  const targetLength = Math.floor(Math.random() * (maxLength - minLength + 1)) + minLength
  let word = ''
  let syllableCount = 0
  
  // Определяем количество слогов (примерно длина/2-3)
  const maxSyllables = Math.max(1, Math.ceil(targetLength / 2))
  
  while (word.length < targetLength && syllableCount < maxSyllables) {
    const isFirst = syllableCount === 0
    const isLast = syllableCount === maxSyllables - 1 || word.length + 3 >= targetLength
    
    const syllable = generateSyllable(isFirst, isLast && allowClosedSyllables)
    
    // Проверяем, не превысим ли мы максимальную длину
    if (word.length + syllable.length <= maxLength) {
      word += syllable
      syllableCount++
    } else {
      break
    }
  }
  
  // Если слово получилось слишком коротким, добавляем еще один слог
  if (word.length < minLength && syllableCount < 4) {
    const additionalSyllable = generateSyllable(false, true)
    if (word.length + additionalSyllable.length <= maxLength) {
      word += additionalSyllable
    }
  }
  
  return word.length >= minLength ? word : generateWord(minLength, maxLength, allowClosedSyllables)
}

export function generateWords(settings: GenerationSettings): GeneratedWord[] {
  const words: GeneratedWord[] = []
  
  for (let i = 0; i < settings.count; i++) {
    const word = generateWord(settings.minLength, settings.maxLength, settings.allowClosedSyllables)
    
    words.push({
      id: generateId(),
      word,
      length: word.length,
      createdAt: new Date()
    })
  }
  
  return words
}

export const DEFAULT_SETTINGS: GenerationSettings = {
  minLength: 4,
  maxLength: 8,
  count: 10,
  allowClosedSyllables: true
}