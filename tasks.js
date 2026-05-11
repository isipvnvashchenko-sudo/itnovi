const express = require('express')
const router = express.Router()
const pool = require('../db')

router.get('/', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM tasks ORDER BY created_at DESC'
        )
        res.json(result.rows)
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: 'Ошибка' })
    }
})

router.post('/', async (req, res) => {
    try {
        const { title, description, status, priority, user_id } = req.body
        const result = await pool.query(
            'INSERT INTO tasks (title, description, status, priority, user_id) VALUES ($1,$2,$3,$4,$5) RETURNING *',
            [title, description, status || 'new', priority || 'medium', user_id]
        )
        res.json(result.rows[0])
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: 'Ошибка' })
    }
})

router.put('/:id', async (req, res) => {
    try {
        const { title, description, status, priority } = req.body
        const result = await pool.query(
            'UPDATE tasks SET title=$1, description=$2, status=$3, priority=$4 WHERE id=$5 RETURNING *',
            [title, description, status, priority, req.params.id]
        )
        res.json(result.rows[0])
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: 'Ошибка' })
    }
})

router.patch('/:id/status', async (req, res) => {
    try {
        const { status } = req.body
        const result = await pool.query(
            'UPDATE tasks SET status=$1 WHERE id=$2 RETURNING *',
            [status, req.params.id]
        )
        res.json(result.rows[0])
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: 'Ошибка' })
    }
})

router.delete('/:id', async (req, res) => {
    try {
        await pool.query('DELETE FROM tasks WHERE id=$1', [req.params.id])
        res.json({ message: 'Удалено' })
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: 'Ошибка' })
    }
})

module.exports = router