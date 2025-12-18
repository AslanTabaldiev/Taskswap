const pool = require('../config/db');

class UserDao {
  // Создать пользователя
  async createUser(name, email, hashedPassword) {
    const result = await pool.query(
      'INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email, avatar, rating, skill_points',
      [name, email, hashedPassword]
    );
    return result.rows[0];
  }

  // Найти пользователя по email
  async findByEmail(email) {
    const result = await pool.query(
      'SELECT * FROM users WHERE email = $1',
      [email]
    );
    return result.rows[0];
  }

  // Найти пользователя по ID
  async findById(id) {
    const result = await pool.query(
      'SELECT id, name, email, avatar, rating, skill_points, created_at FROM users WHERE id = $1',
      [id]
    );
    return result.rows[0];
  }

  // Обновить профиль
  async updateProfile(id, name, avatar) {
    const result = await pool.query(
      'UPDATE users SET name = $1, avatar = $2 WHERE id = $3 RETURNING id, name, email, avatar, rating, skill_points',
      [name, avatar, id]
    );
    return result.rows[0];
  }

  // Увеличить Skill Points
  async addSkillPoints(userId, points) {
    await pool.query(
      'UPDATE users SET skill_points = skill_points + $1 WHERE id = $2',
      [points, userId]
    );
  }
}

module.exports = new UserDao();