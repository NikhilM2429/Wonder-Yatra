const pool = require('../config/db');

class User {
  static async findByEmail(email) {
    const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0] || null;
  }

  static async findById(id) {
    const [rows] = await pool.query('SELECT id, name, email, mobile, role, created_at FROM users WHERE id = ?', [id]);
    return rows[0] || null;
  }

  static async create({ name, email, mobile, password, role = 'user' }) {
    const [result] = await pool.query(
      'INSERT INTO users (name, email, mobile, password, role) VALUES (?, ?, ?, ?, ?)',
      [name, email, mobile, password, role]
    );
    return result.insertId;
  }

  static async getAll() {
    const [rows] = await pool.query('SELECT id, name, email, mobile, role, created_at FROM users ORDER BY created_at DESC');
    return rows;
  }

  static async delete(id) {
    const [result] = await pool.query('DELETE FROM users WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
}

module.exports = User;
