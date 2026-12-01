# Iron Chupa — портфолио

Минимальный одностраничный сайт-портфолио (Vite + React + TypeScript).

## Запуск

```bash
cd portfolio
npm install
npm run dev
```

Сборка: `npm run build` · превью: `npm run preview`

## Как обновить проекты

Отредактируйте массив в [`src/data/projects.ts`](src/data/projects.ts):

- `title`, `summary`, `tags`, `year` — текст карточки
- `accent` — цвет плейсхолдер-обложки
- `href` — ссылка на кейс (опционально)

Процесс: тот же файл, массив `processSteps`.

## Контакты

Email и Telegram сейчас заглушки в `src/App.tsx` (секция Contact и футер).
