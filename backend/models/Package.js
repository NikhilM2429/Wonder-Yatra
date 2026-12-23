const pool = require('../config/db');

class Package {
  static async findAll({ destination, maxPrice } = {}) {
    let query = 'SELECT * FROM holiday_packages WHERE 1=1';
    const params = [];

    if (destination && destination !== 'ALL') {
      query += ' AND (destination LIKE ? OR title LIKE ?)';
      params.push(`%${destination}%`, `%${destination}%`);
    }
    if (maxPrice) {
      query += ' AND price <= ?';
      params.push(parseFloat(maxPrice));
    }
    query += ' ORDER BY rating DESC, price ASC';

    const [rows] = await pool.query(query, params);
    return rows;
  }

  static async findById(id) {
    const [rows] = await pool.query('SELECT * FROM holiday_packages WHERE id = ?', [id]);
    return rows[0] || null;
  }

  static async create(data) {
    const { title, destination, duration, price, rating, image, description, highlights } = data;
    const [result] = await pool.query(
      'INSERT INTO holiday_packages (title, destination, duration, price, rating, image, description, highlights) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [title, destination, duration, price, rating || 4.8, image, description, highlights]
    );
    return result.insertId;
  }

  static async delete(id) {
    const [result] = await pool.query('DELETE FROM holiday_packages WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
}

module.exports = Package;
