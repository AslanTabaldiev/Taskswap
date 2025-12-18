// backend/routes/profile.js
const express = require('express');
const userDao = require('../dao/userDao');
const taskDao = require('../dao/taskDao');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// ПОЛУЧИТЬ ПРОФИЛЬ
router.get('/', authMiddleware, async (req, res) => {
  try {
    const user = await userDao.findById(req.userId);

    if (!user) {
      return res.status(404).json({ error: 'Пользователь не найден' });
    }

    res.json(user);
  } catch (error) {
    console.error('Ошибка получения профиля:', error);
    res.status(500).json({ error: 'Ошибка сервера' });
  }
});

// МОИ ЗАДАЧИ
router.get('/tasks', authMiddleware, async (req, res) => {
  try {
    const tasks = await taskDao.getUserTasks(req.userId);
    res.json(tasks);
  } catch (error) {
    console.error('Ошибка получения задач:', error);
    res.status(500).json({ error: 'Ошибка сервера' });
  }
});

// ОБНОВИТЬ ПРОФИЛЬ
router.put('/', authMiddleware, async (req, res) => {
  const { name, avatar } = req.body;

  try {
    const user = await userDao.updateProfile(req.userId, name, avatar);
    res.json(user);
  } catch (error) {
    console.error('Ошибка обновления профиля:', error);
    res.status(500).json({ error: 'Ошибка сервера' });
  }
});

module.exports = router;