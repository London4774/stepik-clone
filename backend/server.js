const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Разрешаем запросы с твоего React (Vite по умолчанию на 5173)
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

// Проверка подключения к MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB УСПЕШНО подключена!');
  })
  .catch(err => {
    console.log('ОШИБКА подключения к MongoDB:', err.message);
  });

// Простая модель пользователя
const User = mongoose.model('User', new mongoose.Schema({
  name: String,
  email: String,
  password: String
}));

// Главная страница — чтобы увидеть, что сервер живой
app.get('/', (req, res) => {
  res.send(`
    <h1>Backend работает!</h1>
    <p>Если видишь это — сервер запущен</p>
    <p>Если в консоли написано "MongoDB УСПЕШНО подключена!" — всё ок</p>
  `);
});

// Тестовый роут — создаём пользователя
app.post('/api/test', async (req, res) => {
  try {
    const user = await User.create({
      name: "Тестовый юзер",
      email: "test@example.com",
      password: "123456"
    });
    res.json({ message: "Пользователь сохранён в MongoDB!", user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Запуск сервера
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Сервер запущен: http://localhost:${PORT}`);
  console.log(`Перейди сюда → http://localhost:${PORT}`);
});