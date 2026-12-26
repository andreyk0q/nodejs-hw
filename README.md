# nodejs-hw

Express-сервер для роботи з колекцією нотаток у MongoDB (Mongoose).

## Запуск

```bash
npm install
npm run dev
```

У корені проєкту потрібен файл `.env`:

```env
PORT=3000
MONGO_URL=mongodb+srv://<user>:<password>@<cluster>/<database>
```

Якщо `PORT` не задано, сервер запускається на порті 3000.

## Маршрути

| Метод  | Шлях             | Статус | Що робить            |
| ------ | ---------------- | ------ | -------------------- |
| GET    | `/notes`         | 200    | Повертає всі нотатки |
| GET    | `/notes/:noteId` | 200    | Повертає нотатку     |
| POST   | `/notes`         | 201    | Створює нотатку      |
| PATCH  | `/notes/:noteId` | 200    | Оновлює нотатку      |
| DELETE | `/notes/:noteId` | 200    | Видаляє нотатку      |

Якщо нотатку не знайдено, сервер повертає 404 `Note not found`, а для
неіснуючого маршруту — 404 `Route not found`.
