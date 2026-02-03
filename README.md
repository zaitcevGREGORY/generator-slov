# Генератор несуществующих слов

Веб-приложение для генерации несуществующих слов русского языка по фонетическим правилам.

## Возможности

- 🎲 Генерация несуществующих слов по фонетическим правилам русского языка
- ⚙️ Настройка параметров генерации (длина слов, количество, тип слогов)
- 📝 История сгенерированных слов с возможностью поиска
- 💾 Сохранение результатов в облаке (Supabase)
- 📤 Экспорт результатов в JSON формате
- 📱 Адаптивный дизайн для всех устройств
- 🌙 Поддержка темной и светлой темы

## Технологии

- **Frontend**: Next.js 14, React, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui
- **Backend**: Supabase (база данных и аутентификация)
- **Deployment**: Vercel
- **Package Manager**: pnpm

## Установка и запуск

### Предварительные требования

- Node.js 18+ 
- pnpm (рекомендуется) или npm

### Локальная разработка

1. Клонируйте репозиторий:
\`\`\`bash
git clone <repository-url>
cd generator-slov
\`\`\`

2. Установите зависимости:
\`\`\`bash
pnpm install
\`\`\`

3. Создайте файл `.env.local` и добавьте переменные окружения Supabase:
\`\`\`env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
\`\`\`

4. Запустите сервер разработки:
\`\`\`bash
pnpm dev
\`\`\`

5. Откройте [http://localhost:3000](http://localhost:3000) в браузере.

### Настройка Supabase

1. Создайте проект в [Supabase](https://supabase.com)
2. Выполните SQL-запрос для создания таблицы:

\`\`\`sql
CREATE TABLE word_history (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id),
  words TEXT[] NOT NULL,
  settings JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Включаем RLS (Row Level Security)
ALTER TABLE word_history ENABLE ROW LEVEL SECURITY;

-- Политика для чтения собственных записей
CREATE POLICY "Users can view own word history" ON word_history
  FOR SELECT USING (auth.uid() = user_id OR user_id IS NULL);

-- Политика для создания записей
CREATE POLICY "Users can insert word history" ON word_history
  FOR INSERT WITH CHECK (auth.uid() = user_id OR user_id IS NULL);
\`\`\`

3. Скопируйте URL проекта и анонимный ключ в `.env.local`

## Структура проекта

\`\`\`
src/
├── app/                    # Next.js App Router
│   ├── globals.css        # Глобальные стили
│   ├── layout.tsx         # Основной layout
│   └── page.tsx           # Главная страница
├── components/            # React компоненты
│   ├── ui/               # Базовые UI компоненты
│   ├── WordGenerator.tsx # Компонент генерации слов
│   └── HistoryPanel.tsx  # Панель истории
├── lib/                  # Утилиты и библиотеки
│   ├── utils.ts         # Общие утилиты
│   ├── supabase.ts      # Конфигурация Supabase
│   └── wordGenerator.ts # Алгоритм генерации слов
└── types/               # TypeScript типы
    └── index.ts
\`\`\`

## Алгоритм генерации

Приложение использует фонетические правила русского языка:

- **Гласные**: а, е, и, о, у, ы, э, ю, я
- **Согласные**: б, в, г, д, ж, з, к, л, м, н, п, р, с, т, ф, х, ц, ч, ш, щ
- **Согласные кластеры**: бр, вр, гр, др, кр, пр, тр, ст, нт, рт и др.
- **Мягкий знак**: добавляется после мягких согласных с вероятностью 30%

Генерация происходит по слогам с учетом:
- Минимальной и максимальной длины слова
- Открытых и закрытых слогов
- Фонетической естественности русского языка

## Деплой

### Vercel (рекомендуется)

1. Подключите репозиторий к Vercel
2. Добавьте переменные окружения в настройках проекта
3. Деплой произойдет автоматически

### Другие платформы

Приложение совместимо с любыми платформами, поддерживающими Next.js:
- Netlify
- Railway
- Heroku
- DigitalOcean App Platform

## Разработка

### Команды

- `pnpm dev` - запуск сервера разработки
- `pnpm build` - сборка для продакшена
- `pnpm start` - запуск продакшен сервера
- `pnpm lint` - проверка кода

### Добавление новых функций

1. Создайте ветку для новой функции
2. Внесите изменения
3. Протестируйте локально
4. Создайте Pull Request

## Лицензия

MIT License - см. файл LICENSE для деталей.

## Поддержка

Если у вас есть вопросы или предложения, создайте Issue в репозитории.