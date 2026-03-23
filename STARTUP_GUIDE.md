# Инструкция по запуску проекта Старт33

## Обзор проекта

Старт33 - это интернет-магазин автозапчастей, состоящий из трех приложений:
- **API** (apps/api) - бэкенд на Fastify + MongoDB
- **Веб-сайт** (apps/web) - клиентский магазин на Vue 3
- **Админ-панель** (apps/admin) - панель управления на Vue 3

## Предварительные требования

### Необходимое ПО:
1. **Node.js** версии 18.0.0 или выше
   - Скачать: https://nodejs.org/
   - Проверить версию: `node --version`

2. **pnpm** пакетный менеджер
   - Установить: `npm install -g pnpm`
   - Проверить версию: `pnpm --version`

3. **MongoDB** база данных
   - Вариант A: Локальная установка (https://www.mongodb.com/try/download/community)
   - Вариант B: MongoDB Atlas (облачная БД) - https://www.mongodb.com/cloud/atlas

## Установка и запуск

### Шаг 1: Установка зависимостей

Откройте терминал в корневой папке проекта и выполните:

```bash
pnpm install
```

### Шаг 2: Настройка базы данных MongoDB

#### Вариант A: Локальная MongoDB

1. Установите MongoDB Community Server
2. Запустите сервис MongoDB:
   - Windows: MongoDB автоматически запускается как служба
   - macOS: `brew services start mongodb-community`
   - Linux: `sudo systemctl start mongod`

3. База данных будет доступна по адресу: `mongodb://localhost:27017/start33`

#### Вариант B: MongoDB Atlas (облачная)

1. Зарегистрируйтесь на https://www.mongodb.com/cloud/atlas
2. Создайте бесплатный кластер
3. Получите строку подключения (Connection String)
4. Откройте файл `apps/api/.env`
5. Замените `MONGODB_URI` на вашу строку подключения:

```env
PORT=3001
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/start33?retryWrites=true&w=majority
JWT_SECRET=your-super-secret-jwt-key-change-in-production
```

### Шаг 3: Заполнение базы данных тестовыми данными

```bash
pnpm run seed
```

Это создаст:
- Администратора: admin@start33.ru / admin123
- Клиента: customer@start33.ru / customer123
- 6 категорий товаров
- 13 товаров

### Шаг 4: Запуск всех приложений

```bash
pnpm run dev
```

Это запустит:
- **API сервер** на http://localhost:3001
- **Веб-магазин** на http://localhost:3000
- **Админ-панель** на http://localhost:3002

### Альтернативный запуск (по отдельности)

Если нужно запустить приложения по отдельности:

```bash
# Только API
pnpm run dev:api

# Только веб-магазин
pnpm run dev:web

# Только админ-панель
pnpm run dev:admin
```

## Доступ к приложениям

### Веб-магазин (http://localhost:3000)
- Каталог товаров: http://localhost:3000/catalog
- Корзина: http://localhost:3000/cart
- Авторизация: http://localhost:3000/login

### Админ-панель (http://localhost:3002)
- Вход: http://localhost:3002/login
- Логин: admin@start33.ru
- Пароль: admin123

Функции админ-панели:
- **Dashboard** - статистика и быстрые действия
- **Товары** - управление каталогом (CRUD)
- **Категории** - управление категориями (CRUD)
- **Заказы** - просмотр и изменение статуса заказов
- **Пользователи** - управление пользователями и ролями

## Структура проекта

```
start33/
├── apps/
│   ├── api/                    # Бэкенд API
│   │   ├── src/
│   │   │   ├── config/         # Конфигурация (БД, переменные окружения)
│   │   │   ├── controllers/    # Контроллеры API
│   │   │   ├── middleware/     # Middleware (аутентификация)
│   │   │   ├── models/         # Модели Mongoose
│   │   │   ├── routes/         # Маршруты API
│   │   │   ├── services/       # Бизнес-логика
│   │   │   ├── seed/           # Скрипт заполнения БД
│   │   │   └── index.ts        # Точка входа
│   │   └── .env                # Переменные окружения
│   ├── web/                    # Веб-магазин
│   │   ├── src/
│   │   │   ├── components/     # Vue компоненты
│   │   │   ├── views/          # Страницы
│   │   │   ├── stores/         # Pinia stores
│   │   │   ├── styles/         # SCSS стили
│   │   │   └── router/         # Маршрутизация
│   │   └── vite.config.ts
│   └── admin/                  # Админ-панель
│       ├── src/
│       │   ├── views/          # Страницы админки
│       │   ├── stores/         # Pinia stores
│       │   ├── styles/         # Стили админки
│       │   └── router/         # Маршрутизация
│       └── vite.config.ts
├── packages/
│   ├── shared-types/           # Общие TypeScript типы
│   └── ui/                     # UI компоненты
├── package.json                # Корневой package.json
├── pnpm-workspace.yaml         # Конфигурация workspace
└── turbo.json                  # Конфигурация Turborepo
```

## API Endpoints

### Аутентификация
- `POST /api/auth/register` - Регистрация
- `POST /api/auth/login` - Вход
- `GET /api/auth/profile` - Получить профиль (требует токен)

### Товары
- `GET /api/products` - Список товаров (публичный)
- `GET /api/products/:id` - Получить товар (публичный)
- `POST /api/products` - Создать товар (только админ)
- `PUT /api/products/:id` - Обновить товар (только админ)
- `DELETE /api/products/:id` - Удалить товар (только админ)

### Категории
- `GET /api/categories` - Список категорий (публичный)
- `GET /api/categories/:id` - Получить категорию (публичный)
- `POST /api/categories` - Создать категорию (только админ)
- `PUT /api/categories/:id` - Обновить категорию (только админ)
- `DELETE /api/categories/:id` - Удалить категорию (только админ)

### Заказы (только админ)
- `GET /api/orders` - Список заказов с пагинацией
- `GET /api/orders/:id` - Получить заказ
- `PUT /api/orders/:id/status` - Изменить статус заказа

### Пользователи (только админ)
- `GET /api/users` - Список пользователей с пагинацией
- `GET /api/users/:id` - Получить пользователя
- `PUT /api/users/:id/role` - Изменить роль пользователя

## Устранение неполадок

### Ошибка подключения к MongoDB
```
❌ MongoDB connection error
```

**Решение:**
1. Убедитесь, что MongoDB запущена
2. Проверьте строку подключения в `apps/api/.env`
3. Для локальной MongoDB: `mongodb://localhost:27017/start33`
4. Для Atlas: проверьте правильность Connection String

### Порт уже используется
```
Error: listen EADDRINUSE: address already in use :::3001
```

**Решение:**
1. Найдите процесс: `netstat -ano | findstr :3001` (Windows) или `lsof -i :3001` (macOS/Linux)
2. Завершите процесс или измените порт в `apps/api/.env`

### Ошибка TypeScript
```
Не удается найти объявления модуля
```

**Решение:**
```bash
# Переустановите зависимости
pnpm install

# Пересоберите shared-types
cd packages/shared-types && pnpm run build
```

### Админ-панель не загружается

**Решение:**
1. Убедитесь, что API запущен на порту 3001
2. Проверьте, что MongoDB запущена
3. Выполните `pnpm run seed` для заполнения БД
4. Очистите кэш браузера

## Разработка

### Добавление нового товара
1. Зайдите в админ-панель: http://localhost:3002
2. Перейдите в раздел "Товары"
3. Нажмите "+ Добавить товар"
4. Заполните форму и сохраните

### Просмотр заказов
1. Войдите в админ-панель
2. Перейдите в раздел "Заказы"
3. Изменяйте статус заказов через выпадающий список

### Управление пользователями
1. Войдите в админ-панель
2. Перейдите в раздел "Пользователи"
3. Назначайте роли (Клиент/Администратор)

## Технологический стек

### Бэкенд (API)
- **Fastify** - веб-фреймворк
- **MongoDB + Mongoose** - база данных
- **TypeScript** - язык программирования
- **Zod** - валидация данных
- **bcrypt** - хеширование паролей

### Фронтенд (Web + Admin)
- **Vue 3** - фреймворк
- **Composition API** - подход к разработке
- **Pinia** - управление состоянием
- **Vue Router** - маршрутизация
- **Axios** - HTTP клиент
- **SCSS** - стилизация
- **Vite** - сборщик

### Инструменты разработки
- **pnpm** - пакетный менеджер
- **Turborepo** - монорепозиторий
- **ESLint** - линтинг кода
- **Prettier** - форматирование кода
- **TypeScript** - статическая типизация

## Контакты и поддержка

При возникновении проблем:
1. Проверьте эту инструкцию
2. Убедитесь, что все зависимости установлены
3. Проверьте логи в терминале
4. Очистите кэш и переустановите зависимости