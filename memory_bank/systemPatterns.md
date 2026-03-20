# System Patterns

## Архитектура

Next.js App Router с серверными и клиентскими компонентами.

## Структура

```
src/
├── app/           # Next.js pages
├── components/    # UI компоненты
├── lib/           # Утилиты (wordGenerator, supabase, utils)
├── types/         # TypeScript типы
└── hooks/         # React hooks
```

## Ключевые модули

- `wordGenerator.ts` - генерация слов по фонетическим правилам
- `supabase.ts` - клиент Supabase
- `WordGenerator.tsx` - основной компонент генератора
