# 💰 Трекер доходів та витрат
Це застосунок для управління особистими фінансами, побудований на MERN стеку (MongoDB, Express, React, Node.js). Він дозволяє користувачам відстежувати доходи та витрати, переглядати аналітику у вигляді графіків та зберігати історію транзакцій.

## 🚀 Features
- 🔐 Реєстрація та логін
- 👤 Профіль користувача із завантаженням фото
- ➕ Додавання доходів та витрат
- 📊 Інтерактивні графіки (лінійні, кругові, стовпчикові)
- 📈 Аналітика за останні 30/60 днів
- 📥 Завантаження транзакцій у Excel
- 📱 Адаптивний інтерфейс

## 🛠️ Tech Stack
### 🖥 Backend
- 🟢 **Node.js + Express** — серверна логіка та REST API  
- 🍃 **MongoDB + Mongoose** — база даних та ORM  
- 🔑 **JWT** — авторизація та безпека  
- 📂 **Multer** — завантаження зображень  
- 📊 **XLSX** — експорт даних у Excel  
  
### 🎨 Frontend
- ⚛️ **React 18 + Vite** — для побудови інтерфейсу  
- 🎨 **SCSS** — для стилізації компонентів
- 📈 **Recharts** — для побудови графіків і діаграм  
- 🌐 **Axios** — для роботи з API  
- 🔄 **Context API** — для управління станом користувача  

## 📂 Project Structure
```
finance-tracker/
├── backend/         # серверна частина (Node.js, Express, MongoDB)
│   ├── config/      # підключення до БД
│   ├── controllers/ # логіка (auth, income, expense, dashboard)
│   ├── middleware/  # авторизація, завантаження файлів
│   ├── models/      # mongoose-моделі
│   ├── routes/      # REST API маршрути
│   └── server.js    # точка входу
│
├── frontend/        # клієнтська частина (React + Vite)
│   ├── public/              # статичні файли
│   ├── src/
│   │   ├── assets/          # статичні ресурси
│   │   ├── components/      # UI-компоненти
│   │   ├── context/         # глобальний стан
│   │   ├── hooks/           # логіка повторного використання
│   │   ├── pages/           # сторінки
│   │   ├── styles/          # стилі
│   │   ├── utils/           # допоміжні функції
│   │   │── App.jsx          # головний компонент
│   │   └── main.jsx         # точка входу
│   └── index.html
│
└── screenshots/   # скріншоти для README
```

## ⚙️ Installation

```bash
# Клонування репозиторію
git clone https://github.com/Anastassssssia/finance-tracker.git

# Перехід у директорію бекенду
cd backend
npm install

# Створіть .env файл і додайте:
PORT=8000
MONGO_URL=your_mongodb_url
JWT_SECRET=your_secret
CLIENT_URL=http://localhost:5173

# Запуск сервера
npm run dev

# Встановлення фронтенду
cd ../frontend
npm install
npm run dev
```

## 📸 Preview

| Сторінка          | Web версія | Mobile версія |
|:-----------------:|:----------:|:-------------:|
| Логін / Реєстрація  | <img src="./screenshots/web-login.png" height="400"/> | <img src="./screenshots/mobile-register.png" height="400"/> |
| Головна сторінка  | <img src="./screenshots/web-home.png" height="400"/> | <img src="./screenshots/mobile-home.png" height="400"/> |
| Сторінка доходів   | <img src="./screenshots/web-income.png" height="400"/> | <img src="./screenshots/mobile-income.png" height="400"/> |
| Сторінка витрат| <img src="./screenshots/web-expenses.png" height="400"/> | <img src="./screenshots/mobile-expenses.png" height="400"/> |

