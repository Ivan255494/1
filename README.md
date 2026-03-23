# Старт33 - Интернет-магазин автозапчастей

## 📋 О проекте

Интернет-магазин автозапчастей, масел и аксессуаров. Включает клиентский магазин, админ-панель и API сервер.

## 🚀 Быстрый старт

### Предварительные требования

- **Node.js** 18+ ([Скачать](https://nodejs.org/))
- **pnpm** 9.0+ (установите командой: `npm install -g pnpm`)
- **MongoDB** 4.2+ ([Скачать](https://www.mongodb.com/try/download/community) или используйте MongoDB Atlas)

### Шаг 1: Установка зависимостей

Откройте терминал в корневой директории проекта и выполните:

```bash
pnpm install
```

### Шаг 2: Запуск MongoDB

**Вариант 1: Локальная MongoDB**

Установите MongoDB и запустите сервис:

```bash
# Windows (если MongoDB установлен как служба)
net start MongoDB

# Или запустите вручную
mongod --dbpath C:\data\db
```

**Вариант 2: MongoDB Atlas (облачная база)**

1. Создайте бесплатный кластер на https://cloud.mongodb.com
2. Получите строку подключения
3. Создайте файл `apps/api/.env`:
```env
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/start33
PORT=3001
```

### Шаг 3: Заполнение базы данных

```bash
pnpm seed
```

Тестовые аккаунты:
- **Админ:** admin@start33.ru / admin123
- **Покупатель:** customer@start33.ru / customer123

### Шаг 4: Запуск проекта

**Запуск всех приложений одновременно:**

```bash
pnpm dev
```

**Или запуск по отдельности (в разных терминалах):**

```bash
# Терминал 1: API сервер
pnpm dev:api    # http://localhost:3001

# Терминал 2: Интернет-магазин
pnpm dev:web    # http://localhost:3000

# Терминал 3: Админ-панель
pnpm dev:admin  # http://localhost:3002
```

### Шаг 5: Открытие приложений

- **Интернет-магазин:** http://localhost:3000
- **Админ-панель:** http://localhost:3002
- **API:** http://localhost:3001

## 📁 Структура проекта

```
Start33/
├── apps/
│   ├── api/          # Fastify API сервер (порт 3001)
│   │   ├── src/
│   │   │   ├── config/       # Конфигурация (БД, переменные окружения)
│   │   │   ├── controllers/  # Контроллеры API
│   │   │   ├── middleware/   # Middleware (аутентификация)
│   │   │   ├── models/       # Mongoose модели
│   │   │   ├── routes/       # Маршруты API
│   │   │   ├── services/     # Бизнес-логика
│   │   │   └── seed/         # Заполнение БД тестовыми данными
│   │   └── package.json
│   │
│   ├── web/          # Vue клиентский магазин (порт 3000)
│   │   ├── src/
│   │   │   ├── components/   # Компоненты
│   │   │   ├── views/        # Страницы
│   │   │   ├── stores/       # Pinia stores
│   │   │   ├── router/       # Маршрутизация
│   │   │   └── styles/       # Стили
│   │   └── package.json
│   │
│   └── admin/        # Vue админ-панель (порт 3002)
│       ├── src/
│       │   ├── views/        # Страницы админки
│       │   ├── stores/       # Pinia stores
│       │   └── router/       # Маршрутизация
│       └── package.json
│
├── packages/
│   ├── shared-types/ # Общие TypeScript типы
│   └── ui/           # Переиспользуемые UI компоненты
│
├── package.json      # Корневой package.json со скриптами
├── turbo.json        # Turborepo конфигурация
├── pnpm-workspace.yaml
└── README.md
```

## 🛠 Полезные команды

```bash
# Установка зависимостей
pnpm install

# Запуск всех приложений
pnpm dev

# Запуск отдельных приложений
pnpm dev:api
pnpm dev:web
pnpm dev:admin

# Заполнение базы данных
pnpm seed

# Сборка проекта
pnpm build

# Проверка кода
pnpm lint

# Форматирование кода
pnpm format
```

## 🔐 Тестовые аккаунты

После запуска `pnpm seed` будут созданы:

| Email | Пароль | Роль |
|-------|--------|------|
| admin@start33.ru | admin123 | Администратор |
| customer@start33.ru | customer123 | Покупатель |

## 🎯 Функционал

### Интернет-магазин (http://localhost:3000)
- Каталог товаров с фильтрацией и поиском
- Корзина с расчетом стоимости
- Оформление заказов
- Регистрация и авторизация

### Админ-панель (http://localhost:3002)
- Управление товарами (CRUD)
- Управление категориями
- Просмотр и обработка заказов
- Управление пользователями
- Статистика и дашборд

### API (http://localhost:3001)
- RESTful API для всех операций
- JWT аутентификация
- MongoDB база данных

## 🔧 Устранение неполадок

### Ошибка подключения к MongoDB

```
❌ MongoDB connection error
```

**Решение:**
1. Убедитесь, что MongoDB запущен
2. Проверьте строку подключения в `apps/api/.env`
3. Для локальной MongoDB: `mongod --dbpath C:\data\db`

### Ошибка версии MongoDB

```
Server at localhost:27017 reports maximum wire version 7, 
but this version of the Node.js Driver requires at least 8 (MongoDB 4.2)
```

**Решение:**
- Обновите MongoDB до версии 4.2+
- Или используйте MongoDB Atlas

### Порт уже используется

```
Error: listen EADDRINUSE: address already in use :::3001
```

**Решение:**
- Закройте приложение, использующее порт
- Или измените порт в `apps/api/.env`

## 📚 API Endpoints

### Аутентификация
- `POST /api/auth/register` - Регистрация
- `POST /api/auth/login` - Вход покупателя
- `POST /api/auth/admin-login` - Вход администратора
- `GET /api/auth/profile` - Профиль (требует токен)

### Товары
- `GET /api/products` - Список товаров
- `GET /api/products/:id` - Товар по ID
- `POST /api/products` - Создать товар (admin)
- `PUT /api/products/:id` - Обновить товар (admin)
- `DELETE /api/products/:id` - Удалить товар (admin)

### Категории
- `GET /api/categories` - Список категорий
- `POST /api/categories` - Создать категорию (admin)

### Заказы
- `GET /api/orders` - Все заказы (admin)
- `POST /api/orders` - Создать заказ
- `PUT /api/orders/:id/status` - Обновить статус (admin)

### Пользователи
- `GET /api/users` - Список пользователей (admin)
- `PUT /api/users/:id/role` - Изменить роль (admin)

## � Технологии

### Backend
- **Fastify** - веб-фреймворк
- **Mongoose** - ODM для MongoDB
- **TypeScript** - типизация
- **Zod** - валидация

### Frontend
- **Vue 3** - фреймворк
- **Vite** - сборщик
- **Pinia** - управление состоянием
- **Vue Router** - маршрутизация
- **Axios** - HTTP-клиент
- **SCSS** - стилизация

### Инфраструктура
- **Turborepo** - монорепозиторий
- **pnpm** - менеджер пакетов
- **ESLint** - линтинг
- **Prettier** - форматирование

## � Лицензия

Учебный проект.
