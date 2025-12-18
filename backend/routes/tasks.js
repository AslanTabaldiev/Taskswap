// backend/routes/tasks.js
const express = require('express');
const taskDao = require('../dao/taskDao');
const userDao = require('../dao/userDao');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// ПОЛУЧИТЬ ВСЕ ЗАДАЧИ (без авторизации)
router.get('/', async (req, res) => {
  try {
    const tasks = await taskDao.getAllTasks();
    res.json(tasks);
  } catch (error) {
    console.error('Ошибка получения задач:', error);
    res.status(500).json({ error: 'Ошибка сервера' });
  }
});

// СОЗДАТЬ ЗАДАЧУ (требует авторизации)
router.post('/', authMiddleware, async (req, res) => {
  try {
    const task = await taskDao.createTask(req.userId, req.body);

    // Получаем информацию о пользователе
    const user = await userDao.findById(req.userId);

    const taskWithAuthor = {
      ...task,
      author: user.name,
      avatar: user.avatar,
      rating: user.rating,
    };

    res.json(taskWithAuthor);
  } catch (error) {
    console.error('Ошибка создания задачи:', error);
    res.status(500).json({ error: 'Ошибка сервера' });
  }
});

// УДАЛИТЬ ЗАДАЧУ (требует авторизации)
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const task = await taskDao.deleteTask(req.params.id, req.userId);

    if (!task) {
      return res.status(404).json({ error: 'Задача не найдена или у вас нет прав' });
    }

    res.json({ message: 'Задача удалена' });
  } catch (error) {
    console.error('Ошибка удаления задачи:', error);
    res.status(500).json({ error: 'Ошибка сервера' });
  }
});

// ОТКЛИКНУТЬСЯ НА ЗАДАЧУ (требует авторизации)
router.post('/:id/respond', authMiddleware, async (req, res) => {
  const { message } = req.body;

  try {
    await taskDao.addResponse(req.params.id, req.userId, message);
    res.json({ message: 'Отклик отправлен' });
  } catch (error) {
    console.error('Ошибка отклика:', error);
    res.status(500).json({ error: 'Ошибка сервера' });
  }
});

// ПОЛУЧИТЬ ОТКЛИКИ НА ЗАДАЧУ (требует авторизации)
router.get('/:id/responses', authMiddleware, async (req, res) => {
  try {
    const responses = await taskDao.getTaskResponses(req.params.id);
    res.json(responses);
  } catch (error) {
    console.error('Ошибка получения откликов:', error);
    res.status(500).json({ error: 'Ошибка сервера' });
  }
});

module.exports = router;