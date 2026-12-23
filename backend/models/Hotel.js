const pool = require('../config/db');

class Hotel {
  static async findAll({ city, maxPrice, rating } = {}) {
    let query = 'SELECT * FROM hotels WHERE 1=1';
    const params = [];

    if (city && city !== 'ALL') {
      query += ' AND (city LIKE ? OR location LIKE ?)';
      params.push(`%${city}%`, `%${city}%`);
    }
    if (maxPrice) {
      query += ' AND price <= ?';
      params.push(parseFloat(maxPrice));
    }
    if (rating) {
      query += ' AND rating >= ?';
      params.push(parseFloat(rating));
    }
    query += ' ORDER BY rating DESC, price ASC';

    const [rows] = await pool.query(query, params);
    return rows;
  }

  static async findById(id) {
    const [rows] = await pool.query('SELECT * FROM hotels WHERE id = ?', [id]);
    return rows[0] || null;
  }

  static async create(data) {
    const { name, city, location, price, rating, image, facilities, description } = data;
    const [result] = await pool.query(
      'INSERT INTO hotels (name, city, location, price, rating, image, facilities, description) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [name, city, location, price, rating || 4.5, image, facilities, description]
    );
    return result.insertId;
  }

  static async update(id, data) {
    const { name, city, location, price, rating, image, facilities, description } = data;
    const [result] = await pool.query(
      'UPDATE hotels SET name=?, city=?, location=?, price=?, rating=?, image=?, facilities=?, description=? WHERE id=?',
      [name, city, location, price, rating, image, facilities, description, id]
    );
    return result.affectedRows > 0;
  }

  static async delete(id) {
    const [result] = await pool.query('DELETE FROM hotels WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
}

module.exports = Hotel;
