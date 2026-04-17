# Project Example

Демо-проект React SPA для модуля `company-folder-navigation`.

## Стек

- React + TypeScript + Vite
- Tailwind CSS v4
- TanStack Query
- axios
- FSD-структура (`app`, `pages`, `features`, `entities`, `shared`)

## Наполнение

- Демо-страница с навигацией по дереву компаний:
  - хлебные крошки
  - переход по уровням
  - пагинация верхнего уровня
- Мок-данные и мок API:
  - `src/shared/mocks/companies.ts`
  - `src/shared/api/companies.ts`

## Запуск

```bash
npm install
npm run dev
```

Открыть в браузере: `http://localhost:5173`

## Сборка

```bash
npm run build
```

## Структура

- `src/app` — точка входа, роутинг, провайдеры
- `src/pages/company-navigation-demo` — страница демонстрации
- `src/features/company-folder-navigation` — основной модуль
- `src/entities/auth` — мок-хуки авторизации/контекста компании
- `src/shared` — общие UI-компоненты, типы, API, моки, утилиты
