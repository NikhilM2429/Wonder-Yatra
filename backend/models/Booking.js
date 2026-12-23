const pool = require('../config/db');

class Booking {
  static async create(data) {
    const {
      booking_reference,
      user_id,
      booking_type,
      title,
      destination,
      travel_date,
      guests,
      customer_name,
      customer_email,
      customer_phone,
      total_amount,
      payment_method
    } = data;

    const [result] = await pool.query(
      `INSERT INTO bookings 
      (booking_reference, user_id, booking_type, title, destination, travel_date, guests, customer_name, customer_email, customer_phone, total_amount, payment_method, payment_status, booking_status) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Paid', 'Confirmed')`,
      [booking_reference, user_id, booking_type, title, destination, travel_date, guests, customer_name, customer_email, customer_phone, total_amount, payment_method]
    );
    return result.insertId;
  }

  static async findByReference(ref) {
    const [rows] = await pool.query('SELECT * FROM bookings WHERE booking_reference = ?', [ref]);
    return rows[0] || null;
  }

  static async findByUserId(userId) {
    const [rows] = await pool.query('SELECT * FROM bookings WHERE user_id = ? ORDER BY created_at DESC', [userId]);
    return rows;
  }

  static async updateStatus(ref, status) {
    const [result] = await pool.query('UPDATE bookings SET booking_status = ? WHERE booking_reference = ?', [status, ref]);
    return result.affectedRows > 0;
  }
}

module.exports = Booking;
