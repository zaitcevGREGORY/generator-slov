# Быстрый старт

## 1. Установка зависимостей

```bash
pnpm install
```

## 2. Настройка Supabase (опционально)

Если хотите использовать сохранение истории:

1. Создайте проект на [supabase.com](https://supabase.com)
2. Скопируйте `.env.example` в `.env.local`
3. Заполните переменные окружения
4. Выполните SQL для создания таблицы:

```sql
CREATE TABLE word_history (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id),
  words TEXT[] NOT NULL,
  settings JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE word_history ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own word history" ON word_history
  FOR SELECT USING (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Users can insert word history" ON word_history
  FOR INSERT WITH CHECK (auth.uid() = user_id OR user_id IS NULL);
```

## 3. Запуск

```bash
pnpm dev
```

Откройте http://localhost:3000

## Возможности

- ✅ Генерация слов работает без Supabase
- ✅ История сохраняется локально в браузере
- ✅ Экспорт результатов в JSON
- ✅ Адаптивный дизайн
- ✅ Настройка параметров генерации