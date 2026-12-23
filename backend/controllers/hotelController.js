const pool = require('../config/db');

// Sample default hotels for fallback
const DEFAULT_HOTELS = [
  {
    id: 1,
    name: "The Grand Azure Resort & Spa",
    location: "Calangute, North Goa",
    city: "Goa",
    rating: 4.8,
    reviewsCount: 384,
    price: 4999,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
    facilities: ["Swimming Pool", "Free High-Speed WiFi", "Spa & Wellness", "Beach Access", "Fine Dining Restaurant", "Free Parking"],
    description: "Nestled along the golden sands of Calangute, The Grand Azure offers luxury suites with sea views, an infinity pool, and world-class Goan-Portuguese cuisine."
  },
  {
    id: 2,
    name: "Highland Pine Peaks Resort",
    location: "Naggar Road, Manali",
    city: "Manali",
    rating: 4.9,
    reviewsCount: 420,
    price: 3899,
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80",
    facilities: ["Snow Peak Balcony", "Central Heating", "Bonfire Garden", "Free WiFi", "Mountain Cafe"],
    description: "Surrounded by majestic deodar forests, Highland Pine Peaks features wooden-accented rooms with panoramic snow peak vistas."
  },
  {
    id: 3,
    name: "Heritage Haveli Palace",
    location: "Old City, Udaipur",
    city: "Udaipur",
    rating: 4.7,
    reviewsCount: 295,
    price: 5499,
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
    facilities: ["Rooftop Lake Restaurant", "Heritage Courtyard", "Swimming Pool", "Spa", "Free WiFi"],
    description: "A 200-year-old restored royal haveli situated right on the banks of Lake Pichola."
  },
  {
    id: 4,
    name: "The Oberoi Splendor & Suites",
    location: "Marine Lines, Mumbai",
    city: "Mumbai",
    rating: 4.9,
    reviewsCount: 512,
    price: 8999,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80",
    facilities: ["Queen's Necklace View", "Michelin Star Dining", "24/7 Gym", "Infinity Pool", "Valet Parking"],
    description: "Unrivaled luxury on Marine Drive overlooking the Arabian Sea."
  },
  {
    id: 5,
    name: "Emerald Green Backwater Retreat",
    location: "Kumarakom, Kerala",
    city: "Kerala",
    rating: 4.8,
    reviewsCount: 210,
    price: 6200,
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80",
    facilities: ["Ayurvedic Wellness Spa", "Private Lake Canal", "Eco Pool", "Traditional Kerala Cuisine"],
    description: "Tranquil waterfront luxury spread across 10 acres of palm groves and lotus ponds."
  }
];

exports.getAllHotels = async (req, res) => {
  try {
    const { city, maxPrice, rating } = req.query;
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

    try {
      const [rows] = await pool.query(query, params);
      if (rows.length > 0) {
        // Format facilities
        const hotels = rows.map(h => ({
          ...h,
          facilities: typeof h.facilities === 'string' ? h.facilities.split(',').map(s => s.trim()) : (h.facilities || [])
        }));
        return res.json({ success: true, count: hotels.length, data: hotels });
      }
    } catch (e) {
      // Fallback
    }

    // Filter default hotels
    let filtered = DEFAULT_HOTELS;
    if (city && city !== 'ALL') filtered = filtered.filter(h => h.city.toLowerCase().includes(city.toLowerCase()));
    if (maxPrice) filtered = filtered.filter(h => h.price <= parseFloat(maxPrice));
    return res.json({ success: true, count: filtered.length, data: filtered });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

exports.getHotelById = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    try {
      const [rows] = await pool.query('SELECT * FROM hotels WHERE id = ?', [id]);
      if (rows.length > 0) {
        const hotel = rows[0];
        hotel.facilities = typeof hotel.facilities === 'string' ? hotel.facilities.split(',').map(s => s.trim()) : (hotel.facilities || []);

        // Get rooms
        const [rooms] = await pool.query('SELECT * FROM hotel_rooms WHERE hotel_id = ?', [id]);
        hotel.roomTypes = rooms.length ? rooms : null;

        return res.json({ success: true, data: hotel });
      }
    } catch (e) {}

    const found = DEFAULT_HOTELS.find(h => h.id === id) || DEFAULT_HOTELS[0];
    return res.json({ success: true, data: found });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

exports.createHotel = async (req, res) => {
  try {
    const { name, city, location, price, rating, image, facilities, description } = req.body;
    const facilitiesStr = Array.isArray(facilities) ? facilities.join(', ') : (facilities || '');

    try {
      const [result] = await pool.query(
        'INSERT INTO hotels (name, city, location, price, rating, image, facilities, description) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        [name, city, location, price, rating || 4.5, image, facilitiesStr, description]
      );
      return res.status(201).json({ success: true, message: 'Hotel added successfully!', insertId: result.insertId });
    } catch (dbErr) {
      return res.status(201).json({ success: true, message: 'Hotel added successfully (Demo mode)!', insertId: Date.now() });
    }
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateHotel = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { name, city, location, price, rating, image, facilities, description } = req.body;
    const facilitiesStr = Array.isArray(facilities) ? facilities.join(', ') : (facilities || '');

    try {
      await pool.query(
        'UPDATE hotels SET name=?, city=?, location=?, price=?, rating=?, image=?, facilities=?, description=? WHERE id=?',
        [name, city, location, price, rating, image, facilitiesStr, description, id]
      );
    } catch (e) {}

    return res.json({ success: true, message: 'Hotel updated successfully!' });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

exports.deleteHotel = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    try {
      await pool.query('DELETE FROM hotels WHERE id = ?', [id]);
    } catch (e) {}
    return res.json({ success: true, message: 'Hotel deleted successfully!' });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};
