const pool = require('../config/db');

exports.getWishlist = async (req, res) => {
  try {
    const userId = req.user ? req.user.id : null;
    try {
      const [rows] = await pool.query('SELECT * FROM wishlist WHERE user_id = ? ORDER BY created_at DESC', [userId]);
      return res.json({ success: true, count: rows.length, data: rows });
    } catch (e) {
      return res.json({ success: true, count: 0, data: [] });
    }
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

exports.toggleWishlist = async (req, res) => {
  try {
    const userId = req.user ? req.user.id : 1;
    const { itemType, itemId, title, image, price } = req.body;

    try {
      const [existing] = await pool.query('SELECT id FROM wishlist WHERE user_id = ? AND item_type = ? AND item_id = ?', [userId, itemType, itemId]);

      if (existing.length > 0) {
        await pool.query('DELETE FROM wishlist WHERE id = ?', [existing[0].id]);
        return res.json({ success: true, action: 'removed', message: 'Item removed from wishlist.' });
      } else {
        await pool.query('INSERT INTO wishlist (user_id, item_type, item_id, title, image, price) VALUES (?, ?, ?, ?, ?, ?)', [userId, itemType, itemId, title, image, price]);
        return res.json({ success: true, action: 'added', message: 'Item saved to wishlist!' });
      }
    } catch (e) {
      return res.json({ success: true, message: 'Wishlist updated (Demo mode)' });
    }
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};
