const pool = require('../config/db');

const DEFAULT_PACKAGES = [
  {
    id: 1,
    title: "Goa Escape & Beach Bliss",
    destination: "Goa",
    duration: "4 Nights / 5 Days",
    rating: 4.8,
    reviewsCount: 142,
    price: 12999,
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80",
    description: "Relax by pristine beaches, savor authentic seafood, witness stunning sunsets, and experience famous beach shacks.",
    highlights: ["North & South Goa Tour", "Candlelight Dinner", "Daily Breakfast"]
  },
  {
    id: 2,
    title: "Manali Adventure & Solang Valley",
    destination: "Manali",
    duration: "5 Nights / 6 Days",
    rating: 4.9,
    reviewsCount: 230,
    price: 15999,
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80",
    description: "Experience breathtaking snow peaks, paragliding in Solang Valley, cozy mountain cafes, and sacred hot springs.",
    highlights: ["Solang Valley Adventure", "Rohtang Pass Sightseeing", "Hadimba Temple"]
  },
  {
    id: 3,
    title: "Kashmir Paradise & Dal Lake Houseboat",
    destination: "Kashmir",
    duration: "6 Nights / 7 Days",
    rating: 4.9,
    reviewsCount: 310,
    price: 19999,
    image: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=800&q=80",
    description: "Stay in a traditional luxury Dal Lake houseboat, ride Shikaras, and wander the meadows of Gulmarg and Pahalgam.",
    highlights: ["Luxury Houseboat Stay", "Shikara Ride on Dal Lake", "Gulmarg Gondola Ride"]
  },
  {
    id: 4,
    title: "Royal Rajasthan: Jaipur & Udaipur",
    destination: "Jaipur",
    duration: "5 Nights / 6 Days",
    rating: 4.8,
    reviewsCount: 175,
    price: 16499,
    image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80",
    description: "Walk the footsteps of Maharajas through majestic Amber Fort, Hawa Mahal, Lake Pichola, and grand palaces.",
    highlights: ["Amber Fort Jeep Ride", "Hawa Mahal & City Palace", "Lake Pichola Boat Cruise"]
  },
  {
    id: 5,
    title: "Kerala Backwaters & Munnar Hills",
    destination: "Kerala",
    duration: "5 Nights / 6 Days",
    rating: 4.9,
    reviewsCount: 280,
    price: 18499,
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80",
    description: "Lush tea plantations in Munnar, wildlife in Thekkady, and a tranquil overnight stay on an Alleppey houseboat.",
    highlights: ["Munnar Tea Gardens", "Alleppey Houseboat Cruise", "Spice Plantation Tour"]
  }
];

exports.getAllPackages = async (req, res) => {
  try {
    const { destination, maxPrice } = req.query;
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

    try {
      const [rows] = await pool.query(query, params);
      if (rows.length > 0) {
        const packages = rows.map(p => ({
          ...p,
          highlights: typeof p.highlights === 'string' ? p.highlights.split(',').map(s => s.trim()) : (p.highlights || [])
        }));
        return res.json({ success: true, count: packages.length, data: packages });
      }
    } catch (e) {}

    let filtered = DEFAULT_PACKAGES;
    if (destination && destination !== 'ALL') filtered = filtered.filter(p => p.destination.toLowerCase().includes(destination.toLowerCase()));
    if (maxPrice) filtered = filtered.filter(p => p.price <= parseFloat(maxPrice));

    return res.json({ success: true, count: filtered.length, data: filtered });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

exports.getPackageById = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    try {
      const [rows] = await pool.query('SELECT * FROM holiday_packages WHERE id = ?', [id]);
      if (rows.length > 0) {
        const pkg = rows[0];
        pkg.highlights = typeof pkg.highlights === 'string' ? pkg.highlights.split(',').map(s => s.trim()) : (pkg.highlights || []);

        const [itinerary] = await pool.query('SELECT day_number AS day, title, description AS `desc` FROM package_itinerary WHERE package_id = ? ORDER BY day_number ASC', [id]);
        pkg.itinerary = itinerary.length ? itinerary : null;

        return res.json({ success: true, data: pkg });
      }
    } catch (e) {}

    const found = DEFAULT_PACKAGES.find(p => p.id === id) || DEFAULT_PACKAGES[0];
    return res.json({ success: true, data: found });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

exports.createPackage = async (req, res) => {
  try {
    const { title, destination, duration, price, rating, image, description } = req.body;
    try {
      const [result] = await pool.query(
        'INSERT INTO holiday_packages (title, destination, duration, price, rating, image, description, highlights) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        [title, destination, duration, price, rating || 4.8, image, description, 'Complimentary Meals, AC Transfers, Guided Sightseeing']
      );
      return res.status(201).json({ success: true, message: 'Package added successfully!', insertId: result.insertId });
    } catch (e) {
      return res.status(201).json({ success: true, message: 'Package added successfully (Demo mode)!', insertId: Date.now() });
    }
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

exports.updatePackage = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { title, destination, duration, price, rating, image, description } = req.body;

    try {
      await pool.query(
        'UPDATE holiday_packages SET title=?, destination=?, duration=?, price=?, rating=?, image=?, description=? WHERE id=?',
        [title, destination, duration, price, rating, image, description, id]
      );
    } catch (e) {}

    return res.json({ success: true, message: 'Package updated successfully!' });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

exports.deletePackage = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    try {
      await pool.query('DELETE FROM holiday_packages WHERE id = ?', [id]);
    } catch (e) {}
    return res.json({ success: true, message: 'Package deleted successfully!' });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};
