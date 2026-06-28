const express = require('express');
const { getDb } = require('../db');
const { validateTask } = require('../validators/task.validator');

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const { assigned_user, status, priority } = req.query;
    const where = [];
    const params = [];

    if (assigned_user) {
      where.push('assigned_user = ?');
      params.push(assigned_user);
    }

    if (status) {
      where.push('status = ?');
      params.push(status);
    }

    if (priority) {
      where.push('priority = ?');
      params.push(priority);
    }

    const sql = `SELECT * FROM tasks${where.length ? ` WHERE ${where.join(' AND ')}` : ''} ORDER BY id DESC`;
    const db = await getDb();
    const tasks = await db.all(sql, params);

    res.json(tasks);
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const db = await getDb();
    const task = await db.get('SELECT * FROM tasks WHERE id = ?', req.params.id);

    if (!task) return res.status(404).json({ error: 'Task not found' });

    res.json(task);
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const errors = validateTask(req.body);
    if (errors.length) return res.status(400).json({ errors });

    const db = await getDb();
    const result = await db.run(
      `INSERT INTO tasks (title, description, priority, status, assigned_user)
       VALUES (?, ?, ?, ?, ?)`,
      req.body.title,
      req.body.description || '',
      req.body.priority,
      req.body.status,
      req.body.assigned_user
    );

    const task = await db.get('SELECT * FROM tasks WHERE id = ?', result.lastID);
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
});

router.put('/:id', async (req, res, next) => {
  try {
    const errors = validateTask(req.body);
    if (errors.length) return res.status(400).json({ errors });

    const db = await getDb();
    const existingTask = await db.get('SELECT * FROM tasks WHERE id = ?', req.params.id);
    if (!existingTask) return res.status(404).json({ error: 'Task not found' });

    await db.run(
      `UPDATE tasks
       SET title = ?, description = ?, priority = ?, status = ?, assigned_user = ?, updated_at = CURRENT_TIMESTAMP
       WHERE id = ?`,
      req.body.title,
      req.body.description || '',
      req.body.priority,
      req.body.status,
      req.body.assigned_user,
      req.params.id
    );

    const task = await db.get('SELECT * FROM tasks WHERE id = ?', req.params.id);
    res.json(task);
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const db = await getDb();
    const existingTask = await db.get('SELECT * FROM tasks WHERE id = ?', req.params.id);
    if (!existingTask) return res.status(404).json({ error: 'Task not found' });

    await db.run('DELETE FROM tasks WHERE id = ?', req.params.id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

module.exports = router;
