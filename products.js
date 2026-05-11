const express = require('express')
const router = express.Router()
const pool = require('../db')

router.get('/', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT p.id, p.title, p.description, u.full_name AS customer, p.created_at FROM products p JOIN users u ON p.user_id = u.id ORDER BY p.created_at DESC'
        )
        res.json(result.rows)
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: 'Ошибка' })
    }
})

router.post('/', async (req, res) => {
    try {
        const { title, description, user_id } = req.body
        const result = await pool.query(
            'INSERT INTO products (title, description, user_id) VALUES ($1,$2,$3) RETURNING *',
            [title, description, user_id]
        )
        res.json(result.rows[0])
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: 'Ошибка' })
    }
})

router.delete('/:id', async (req, res) => {
    try {
        await pool.query('DELETE FROM products WHERE id=$1', [req.params.id])
        res.json({ message: 'Удалено' })
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: 'Ошибка' })
    }
})

module.exports = router