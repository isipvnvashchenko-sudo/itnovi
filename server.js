const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRouter = require('./routes/auth');
const productsRouter = require('./routes/products');
const tasksRouter = require('./routes/tasks');

const app = express();

// Улучшенная настройка CORS
app.use(cors({
    origin: ['http://localhost:5500', 'http://127.0.0.1:5500', 'http://127.0.0.1:5000'],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    credentials: true
}));

app.use(express.json());

// Логирование всех запросов (для отладки)
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Статические файлы — исправил путь (у тебя папка называется fronend)
app.use(express.static('../fronend'));

app.use('/auth', authRouter);
app.use('/products', productsRouter);
app.use('/tasks', tasksRouter);


app.get('/', (req, res) => {
    res.send('Сервер работает!');
});

app.listen(process.env.PORT, () => {
    console.log(`Сервер запущен на порту ${process.env.PORT}`);
});