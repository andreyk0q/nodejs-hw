# nodejs-hw

Express-сервер для роботи з колекцією нотаток.

## Запуск

```bash
npm install
npm run dev
```

У корені проєкту потрібен файл `.env`:

```env
PORT=3000
```

Якщо `PORT` не задано, сервер запускається на порті 3000.

## Маршрути

| Метод | Шлях             | Статус | Відповідь                                         |
| ----- | ---------------- | ------ | ------------------------------------------------- |
| GET   | `/notes`         | 200    | `{ "message": "Retrieved all notes" }`            |
| GET   | `/notes/:noteId` | 200    | `{ "message": "Retrieved note with ID: noteId" }` |
| GET   | `/test-error`    | 500    | `{ "message": "Simulated server error" }`         |
| —     | будь-який інший  | 404    | `{ "message": "Route not found" }`                |
