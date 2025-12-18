const pool = require('../config/db');

class TaskDao {
  // Получить все активные задачи
  async getAllTasks() {
    const result = await pool.query(`
      SELECT 
        t.id,
        t.title,
        t.description,
        t.category,
        t.price,
        t.payment_type,
        t.barter_offer,
        t.address,
        t.due_date_time,
        (SELECT COUNT(*) FROM task_responses r WHERE r.task_id = t.id) AS responses,
        t.status,
        t.created_at,
        u.name AS author,
        u.avatar,
        u.rating,
        CASE WHEN t.payment_type = 'barter' THEN true ELSE false END AS barter
      FROM tasks t
      JOIN users u ON t.user_id = u.id
      WHERE t.status = 'active'
      ORDER BY t.created_at DESC
    `);
    return result.rows;
  }

  // Создать задачу
  async createTask(userId, taskData) {
    const {
      title,
      description,
      category,
      price,
      payment_type,
      barter_offer,
      address,
      due_date_time
    } = taskData;

    if (payment_type === "barter" && (!barter_offer || !barter_offer.trim())) {
      throw new Error("Для обмена навыками необходимо указать barter_offer");
    }

    const result = await pool.query(
      `INSERT INTO tasks 
        (user_id, title, description, category, price, payment_type, barter_offer, address, due_date_time)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
       RETURNING *`,
      [
        userId,
        title,
        description,
        category,
        payment_type === 'barter' ? 0 : price || 0,
        payment_type,
        barter_offer || null,
        address || null,
        due_date_time || null
      ]
    );

    return result.rows[0];
  }

  // Получить задачи конкретного пользователя
  async getUserTasks(userId) {
    const result = await pool.query(`
      SELECT 
        t.*,
        (SELECT COUNT(*) FROM task_responses r WHERE r.task_id = t.id) AS responses,
        u.name AS author,
        u.avatar,
        u.rating,
        CASE WHEN t.payment_type = 'barter' THEN true ELSE false END AS barter
      FROM tasks t
      JOIN users u ON t.user_id = u.id
      WHERE t.user_id = $1
      ORDER BY t.created_at DESC
    `, [userId]);
    return result.rows;
  }

  // Удалить задачу (только свою)
  async deleteTask(taskId, userId) {
    const result = await pool.query(
      'DELETE FROM tasks WHERE id = $1 AND user_id = $2 RETURNING *',
      [taskId, userId]
    );
    return result.rows[0];
  }

  // Найти задачу по ID
  async findById(taskId) {
    const result = await pool.query(
      `SELECT 
         t.*,
         u.name AS author,
         u.avatar,
         u.rating
       FROM tasks t
       JOIN users u ON t.user_id = u.id
       WHERE t.id = $1`,
      [taskId]
    );
    return result.rows[0];
  }

  // Добавить отклик на задачу
  async addResponse(taskId, userId, message) {
    await pool.query(
      'INSERT INTO task_responses (task_id, user_id, message) VALUES ($1, $2, $3)',
      [taskId, userId, message]
    );

    // Удаляем поле responses из tasks (если считали через COUNT), чтобы не дублировать
  }

  // Получить отклики на задачу
  async getTaskResponses(taskId) {
    const result = await pool.query(`
      SELECT 
        r.*,
        u.name,
        u.avatar,
        u.rating
      FROM task_responses r
      JOIN users u ON r.user_id = u.id
      WHERE r.task_id = $1
      ORDER BY r.created_at DESC
    `, [taskId]);
    return result.rows;
  }
}

module.exports = new TaskDao();