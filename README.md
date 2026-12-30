# 🌍 TravelMap — Interactive Travel Atlas & Diary

### 🌍 Language / Язык

*Click on a section below to expand it / Нажмите на секцию ниже, чтобы развернуть её*

<details open>
<summary><strong>[ RU ] РУССКАЯ ВЕРСИЯ — ОБЗОР ПРОЕКТА</strong></summary>

<br>

Полнофункциональное Fullstack веб-приложение для путешественников, объединяющее интерактивную карту мира на **D3.js**, тревел-дневник (альбомы, оценки стран, локальные чаты) и систему геймификации с внутренней экономикой.

🔗 **Live Demo:** [Открыть TravelMap(задеплоен только фронт)](https://ostrovskyiv.github.io/TravelMap/)

---

#### 🛠 Технологический стек

* **Frontend:** Vue 3 (Composition API), TypeScript, Pinia (+ Persisted State), Tailwind CSS v4, Vue Router
* **Map Engine:** D3.js (проекция Меркатора, рендеринг GeoJSON, плавный зум, fly-to навигация, расчёт дистанции по формуле гаверсинусов)
* **Architecture:** Feature-Sliced Design (FSD)
* **Backend:** Node.js, Express 5, TypeScript
* **Database & Auth:** PostgreSQL, JWT, bcryptjs, Multer, Sharp, Nodemailer

---

#### ✨ Ключевая функциональность

* **Кастомный движок карты (`MapRenderer.ts`):** отрисовка стран по GeoJSON, динамическая смена визуальных тем (`Classic Luxury`, `Woodcraft 3D`, `Vintage Atlas`) через CSS-переменные, построение маршрутов с подсчётом расстояния в км.
* **Тревел-дневник и прогресс:** разблокировка посещённых стран и городов с цветовой градацией прогресса на карте, оценка локаций по 4 критериям, локальные чаты с ответами и реакциями, фотоальбомы.
* **Геймификация и экономика:** внутренняя валюта `Credits (CR)`, мини-игра «Угадай флаг», магазин визуальных тем и кастомизации профиля, VIP-статус и глобальные лидерборды.

---

#### 📂 Структура проекта

```text
TravelMap/
├── frontend/src/
│   ├── app/        # Провайдеры (Pinia, Router), глобальные стили и layout
│   ├── pages/      # Страницы (Атлас, Магазин, Лидерборд, Профиль, Настройки)
│   ├── widgets/    # Сайдбар, консоль администратора, инструменты карты, поиск
│   ├── features/   # Авторизация, мини-игра «Угадай флаг», переключатель языка
│   ├── entities/   # Движок карты D3.js, темы, данные стран и городов, сторы
│   └── shared/     # UI-компоненты, API-клиент, утилиты
└── backend/src/
    ├── modules/    # Модули REST API (auth, users, map, economy)
    ├── shared/     # Подключение к PostgreSQL и JWT middleware
    └── server.ts   # Точка входа Express-сервера
```

---

#### 🚀 Локальный запуск

```bash
# 1. Запуск Backend
cd backend
npm install
# Создайте .env (PORT, DB_USER, DB_PASSWORD, DB_HOST, DB_PORT, DB_NAME, JWT_SECRET)
npm run dev

# 2. Запуск Frontend
cd ../frontend
npm install
npm run dev
```

</details>

<details>
<summary><strong>[ US ] ENGLISH VERSION — PROJECT OVERVIEW</strong></summary>

<br>

A full-stack web application for travelers combining a custom **D3.js** interactive world map, a personal travel diary (location ratings, local chats, photo albums), and a gamified economy system.

🔗 **Live Demo:** [Open TravelMap (only the frontend is deployed)]([https://github.io](https://ostrovskyiv.github.io/TravelMap/))

---

#### 🛠 Tech Stack

* **Frontend:** Vue 3 (Composition API), TypeScript, Pinia (+ Persisted State), Tailwind CSS v4, Vue Router
* **Map Engine:** D3.js (Mercator projection, GeoJSON rendering, smooth zoom, fly-to camera transitions, Haversine distance calculation)
* **Architecture:** Feature-Sliced Design (FSD)
* **Backend:** Node.js, Express 5, TypeScript
* **Database & Auth:** PostgreSQL, JWT, bcryptjs, Multer, Sharp, Nodemailer

---

#### ✨ Key Features

* **Custom D3.js Map Engine (`MapRenderer.ts`):** GeoJSON country rendering, dynamic theme switching (`Classic Luxury`, `Woodcraft 3D`, `Vintage Atlas`) powered by CSS variables, and multi-point route builder with distance calculation.
* **Travel Diary & Progress Tracking:** country and city unlocking with dynamic progress color scales, 4-criteria location ratings, real-time country discussions with replies and reactions, and memory albums.
* **Gamification & Economy:** in-app `Credits (CR)` currency, "Guess the Flag" mini-game, theme and profile customization shop, VIP access, and global leaderboards.

---

#### 📂 Project Structure

```text
TravelMap/
├── frontend/src/
│   ├── app/        # Providers (Pinia, Router), global styles, and root layout
│   ├── pages/      # Views (Atlas, Shop, Leaderboard, Profile, Settings)
│   ├── widgets/    # Sidebar, admin console, map tools, search dock
│   ├── features/   # Auth flow, "Guess the Flag" game, language switcher
│   ├── entities/   # D3.js map engine, visual themes, country/city datasets, stores
│   └── shared/     # UI kit, API layer, helpers
└── backend/src/
    ├── modules/    # REST API modules (auth, users, map, economy)
    ├── shared/     # PostgreSQL connection and JWT middleware
    └── server.ts   # Express server entry point
```

---

#### 🚀 Local Setup

```bash
# 1. Start Backend
cd backend
npm install
# Configure .env (PORT, DB_USER, DB_PASSWORD, DB_HOST, DB_PORT, DB_NAME, JWT_SECRET)
npm run dev

# 2. Start Frontend
cd ../frontend
npm install
npm run dev
```

</details>
