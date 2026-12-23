const pool = require('../config/db');

exports.getDestinations = async (req, res) => {
  try {
    try {
      const [rows] = await pool.query('SELECT * FROM destinations ORDER BY id ASC');
      if (rows.length) return res.json({ success: true, data: rows });
    } catch (e) {}

    const defaultDests = [
      { id: 1, name: "Goa", tagline: "Sun, Sand & Vibrant Nightlife", price: 12999, image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80", rating: 4.8 },
      { id: 2, name: "Manali", tagline: "Snowy Peaks & Alpine Thrills", price: 15999, image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80", rating: 4.9 },
      { id: 3, name: "Kashmir", tagline: "Paradise on Earth & Dal Lake", price: 19999, image: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=800&q=80", rating: 4.9 },
      { id: 4, name: "Jaipur", tagline: "The Royal Pink City & Forts", price: 9999, image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80", rating: 4.7 },
      { id: 5, name: "Kerala", tagline: "God's Own Country & Backwaters", price: 17499, image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80", rating: 4.8 },
      { id: 6, name: "Udaipur", tagline: "Lakes, Palaces & Romance", price: 14500, image: "https://images.unsplash.com/photo-1585123388867-3bfe6dd4bdbf?auto=format&fit=crop&w=800&q=80", rating: 4.7 },
      { id: 7, name: "Mumbai", tagline: "City of Dreams & Marine Drive", price: 8999, image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=800&q=80", rating: 4.6 },
      { id: 8, name: "Delhi", tagline: "Historic Monuments & Flavors", price: 7999, image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=800&q=80", rating: 4.6 }
    ];
    return res.json({ success: true, data: defaultDests });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

exports.getFlights = async (req, res) => {
  try {
    const flights = [
      { id: 1, airline: "IndiGo", flightNo: "6E-2041", from: "DEL", fromCity: "New Delhi", to: "GOI", toCity: "Goa", depTime: "06:15", arrTime: "08:50", duration: "2h 35m", stops: "Non-stop", price: 4899 },
      { id: 2, airline: "Air India", flightNo: "AI-883", from: "DEL", fromCity: "New Delhi", to: "BOM", toCity: "Mumbai", depTime: "09:00", arrTime: "11:15", duration: "2h 15m", stops: "Non-stop", price: 5299 },
      { id: 3, airline: "Vistara", flightNo: "UK-992", from: "BOM", fromCity: "Mumbai", to: "GOI", toCity: "Goa", depTime: "14:20", arrTime: "15:35", duration: "1h 15m", stops: "Non-stop", price: 3799 },
      { id: 4, airline: "Akasa Air", flightNo: "QP-1304", from: "BLR", fromCity: "Bengaluru", to: "DEL", toCity: "New Delhi", depTime: "17:40", arrTime: "20:30", duration: "2h 50m", stops: "Non-stop", price: 4699 },
      { id: 5, airline: "SpiceJet", flightNo: "SG-8192", from: "DEL", fromCity: "New Delhi", to: "SXR", toCity: "Srinagar", depTime: "11:30", arrTime: "13:00", duration: "1h 30m", stops: "Non-stop", price: 6499 }
    ];
    return res.json({ success: true, data: flights });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

exports.getTrains = async (req, res) => {
  try {
    const trains = [
      { id: 1, trainNo: "12004", name: "Lucknow Swarna Shatabdi", from: "New Delhi (NDLS)", to: "Lucknow (LKO)", depTime: "06:10", arrTime: "12:40", duration: "6h 30m", classes: [{ type: "CC", price: 1165, seats: "Available-42" }, { type: "EC", price: 2125, seats: "Available-14" }] },
      { id: 2, trainNo: "12952", name: "Mumbai Rajdhani Express", from: "New Delhi (NDLS)", to: "Mumbai Central (MMCT)", depTime: "16:55", arrTime: "08:35", duration: "15h 40m", classes: [{ type: "3A", price: 2450, seats: "Available-28" }, { type: "2A", price: 3480, seats: "Available-16" }, { type: "1A", price: 4950, seats: "Available-04" }] },
      { id: 3, trainNo: "22436", name: "Vande Bharat Express", from: "New Delhi (NDLS)", to: "Varanasi (BSB)", depTime: "06:00", arrTime: "14:00", duration: "8h 00m", classes: [{ type: "CC", price: 1750, seats: "Available-85" }, { type: "EC", price: 3300, seats: "Available-18" }] },
      { id: 4, trainNo: "12414", name: "Jammu Rajdhani Express", from: "New Delhi (NDLS)", to: "Jammu Tawi (JAT)", depTime: "20:40", arrTime: "05:00", duration: "8h 20m", classes: [{ type: "3A", price: 1890, seats: "Available-35" }, { type: "2A", price: 2750, seats: "Available-12" }] }
    ];
    return res.json({ success: true, data: trains });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

exports.getBuses = async (req, res) => {
  try {
    const buses = [
      { id: 1, operator: "Zingbus Electric", busType: "Volvo Multi-Axle AC Sleeper (2+1)", from: "Delhi", to: "Manali", depTime: "20:30", arrTime: "09:00", duration: "12h 30m", rating: 4.7, seatsLeft: 8, price: 1299 },
      { id: 2, operator: "IntrCity SmartBus", busType: "Bharat Benz AC Seater (2+2)", from: "Delhi", to: "Jaipur", depTime: "07:00", arrTime: "12:30", duration: "5h 30m", rating: 4.8, seatsLeft: 16, price: 549 },
      { id: 3, operator: "VRL Travels", busType: "Scania AC Multi-Axle Sleeper", from: "Mumbai", to: "Goa", depTime: "21:00", arrTime: "08:30", duration: "11h 30m", rating: 4.6, seatsLeft: 12, price: 1499 },
      { id: 4, operator: "KSRTC Swift", busType: "Airavat Club Class AC", from: "Bengaluru", to: "Kochi", depTime: "21:30", arrTime: "07:00", duration: "9h 30m", rating: 4.9, seatsLeft: 19, price: 1150 }
    ];
    return res.json({ success: true, data: buses });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

exports.getCabs = async (req, res) => {
  try {
    const cabs = [
      { id: 1, carType: "Hatchback", model: "WagonR / Tiago or similar", seating: "4 Passengers + 1 Bag", rating: 4.7, pricePerKm: 11, baseFare: 1499, eta: "10 mins" },
      { id: 2, carType: "Sedan", model: "Dzire / Etios or similar", seating: "4 Passengers + 2 Bags", rating: 4.9, pricePerKm: 13, baseFare: 1899, eta: "8 mins" },
      { id: 3, carType: "SUV", model: "Ertiga / Carens or similar", seating: "6 Passengers + 3 Bags", rating: 4.8, pricePerKm: 18, baseFare: 2699, eta: "15 mins" },
      { id: 4, carType: "Prime Innova", model: "Innova Crysta Luxury", seating: "7 Passengers + 4 Bags", rating: 4.9, pricePerKm: 22, baseFare: 3499, eta: "12 mins" }
    ];
    return res.json({ success: true, data: cabs });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};
