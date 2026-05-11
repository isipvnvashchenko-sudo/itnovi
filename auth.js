const express = require('express');
const router = express.Router();
const pool = require('../db');

router.post('/register', async (req, res) => {
    console.log('REGISTER BODY:', req.body);

    try {
        const {
            full_name,
            email,
            login,
            password,
            role = 'customer'
        } = req.body;

        
        if (!full_name || !email || !login || !password) {
            return res.status(400).json({
                error: 'Все поля обязательны'
            });
        }

        console.log('Проверяем существование пользователя...');

        
        const existing = await pool.query(
            'SELECT id FROM users WHERE login = $1 OR email = $2',
            [login, email]
        );

        console.log('EXISTING:', existing.rows);

        if (existing.rows.length > 0) {
            return res.status(409).json({
                error: 'Пользователь с таким логином или email уже существует'
            });
        }

        console.log('Добавляем нового пользователя...');

        
        const result = await pool.query(
            `
            INSERT INTO users (
                full_name,
                email,
                login,
                password,
                role
            )
            VALUES ($1, $2, $3, $4, $5)
            RETURNING id, full_name, email, login, role
            `,
            [full_name, email, login, password, role]
        );

        console.log('Пользователь создан:', result.rows[0]);

        return res.status(201).json({
            message: 'Регистрация прошла успешно',
            user: result.rows[0]
        });

    } catch (error) {
        console.error('ОШИБКА РЕГИСТРАЦИИ:', error);

        return res.status(500).json({
            error: error.message
        });
    }
});

router.post('/login', async (req, res) => {
    console.log('LOGIN BODY:', req.body);

    try {
        const { login, password } = req.body;

        
        if (!login || !password) {
            return res.status(400).json({
                message: 'Введите логин и пароль'
            });
        }

        console.log('Ищем пользователя...');

       
        const result = await pool.query(
            'SELECT * FROM users WHERE login = $1 AND password = $2',
            [login, password]
        );

        console.log('RESULT:', result.rows);

        const user = result.rows[0];

        
        if (!user) {
            console.log('Неверный логин или пароль');

            return res.status(401).json({
                message: 'Неверный логин или пароль'
            });
        }

        console.log('Успешный вход:', user.login);

        // Успешный вход
        return res.json({
            message: 'Успешный вход',
            user: {
                id: user.id,
                full_name: user.full_name,
                email: user.email,
                login: user.login,
                role: user.role
            }
        });

    } catch (error) {
        console.error('ОШИБКА LOGIN:', error);

        return res.status(500).json({
            error: error.message
        });
    }
});

module.exports = router;