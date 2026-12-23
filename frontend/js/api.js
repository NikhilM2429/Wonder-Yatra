/**
 * WandarLust - Central API Client & Data Provider
 * Connects to the Express.js REST API with smart fallback mock data
 * so the frontend works both standalone and with the backend.
 */

const API_BASE_URL = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
  ? (window.location.port === '5000' ? '/api' : 'http://localhost:5000/api')
  : '/api';

// Realistic sample mock database for smooth offline/standalone frontend functionality
const MOCK_DATA = {
  destinations: [
    { id: 1, name: "Goa", tagline: "Sun, Sand & Vibrant Nightlife", price: 12999, image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80", rating: 4.8 },
    { id: 2, name: "Manali", tagline: "Snowy Peaks & Alpine Thrills", price: 15999, image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80", rating: 4.9 },
    { id: 3, name: "Kashmir", tagline: "Paradise on Earth & Dal Lake", price: 19999, image: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=800&q=80", rating: 4.9 },
    { id: 4, name: "Jaipur", tagline: "The Royal Pink City & Forts", price: 9999, image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80", rating: 4.7 },
    { id: 5, name: "Kerala", tagline: "God's Own Country & Backwaters", price: 17499, image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80", rating: 4.8 },
    { id: 6, name: "Udaipur", tagline: "Lakes, Palaces & Romance", price: 14500, image: "https://images.unsplash.com/photo-1585123388867-3bfe6dd4bdbf?auto=format&fit=crop&w=800&q=80", rating: 4.7 },
    { id: 7, name: "Mumbai", tagline: "City of Dreams & Marine Drive", price: 8999, image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=800&q=80", rating: 4.6 },
    { id: 8, name: "Delhi", tagline: "Historic Monuments & Flavors", price: 7999, image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=800&q=80", rating: 4.6 }
  ],
  packages: [
    {
      id: 1,
      title: "Goa Escape & Beach Bliss",
      destination: "Goa",
      duration: "4 Nights / 5 Days",
      nights: 4,
      days: 5,
      rating: 4.8,
      reviewsCount: 142,
      price: 12999,
      originalPrice: 16999,
      image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80",
      description: "Relax by pristine beaches, savor authentic seafood, witness stunning sunsets, and experience famous beach shacks.",
      highlights: ["North & South Goa Tour", "Candlelight Dinner", "Water Sports Voucher", "Daily Breakfast"],
      itinerary: [
        { day: 1, title: "Arrival in Goa & Beach Leisure", desc: "Arrive at Goa Airport/Station, transfer to your resort. Spend evening relaxing at Calangute beach." },
        { day: 2, title: "North Goa Heritage & Shacks", desc: "Visit Aguada Fort, Chapora Fort, and explore Baga Beach shacks with complimentary water sports." },
        { day: 3, title: "South Goa Cultural Exploration", desc: "Explore Old Goa Basilicas, Mangueshi Temple, and enjoy an evening sunset cruise on Mandovi River." },
        { day: 4, title: "Dudhsagar Falls / Island Trip", desc: "Optional day trip to Dudhsagar Waterfalls and spice plantation with lunch." },
        { day: 5, title: "Departure with Sweet Memories", desc: "Breakfast at hotel, free time for souvenir shopping at Anjuna flea market, departure transfer." }
      ],
      inclusions: ["4 Nights in 4-Star Resort", "Daily Breakfast & Dinner", "Airport/Station Transfers (AC Private Cab)", "All Sightseeing as per Itinerary", "Mandovi River Sunset Cruise Tickets"],
      exclusions: ["Flight / Train Tickets", "Personal Expenses & Water Sports Tips", "Entry fees to monuments", "Anything not in inclusions"]
    },
    {
      id: 2,
      title: "Manali Adventure & Solang Valley",
      destination: "Manali",
      duration: "5 Nights / 6 Days",
      nights: 5,
      days: 6,
      rating: 4.9,
      reviewsCount: 230,
      price: 15999,
      originalPrice: 20999,
      image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80",
      description: "Experience breathtaking snow peaks, paragliding in Solang Valley, cozy mountain cafes, and sacred hot springs.",
      highlights: ["Solang Valley Adventure", "Rohtang Pass Sightseeing", "Hadimba Temple", "Kasol & Manikaran Excursion"],
      itinerary: [
        { day: 1, title: "Delhi to Manali Overnight Volvo", desc: "Board comfortable AC Volvo coach from Delhi to Manali." },
        { day: 2, title: "Arrival & Manali Local Sightseeing", desc: "Check-in at mountain resort. Visit Hadimba Temple, Vashisht Hot Springs, and Mall Road." },
        { day: 3, title: "Solang Valley Snow Adventure", desc: "Exciting day at Solang Valley. Enjoy zorbing, quad biking, and breathtaking cable car ride." },
        { day: 4, title: "Atal Tunnel & Sissu Excursion", desc: "Drive through Atal Tunnel into Lahaul Valley. Explore frozen waterfalls and snowy landscapes." },
        { day: 5, title: "Kasol & Manikaran Gurudwara", desc: "Day excursion to scenic Parvati Valley, Kasol cafes, and hot sulfur springs at Manikaran." },
        { day: 6, title: "Departure", desc: "Explore Old Manali cafes, checkout and board evening Volvo back to Delhi." }
      ],
      inclusions: ["AC Volvo Delhi-Manali-Delhi", "4 Nights Deluxe Mountain View Room", "Breakfast & Dinner", "Private Cab for Sightseeing", "Bonfire Evening"],
      exclusions: ["Rohtang Pass Permit (direct pay)", "Activity gear rentals", "Meals during travel"]
    },
    {
      id: 3,
      title: "Kashmir Paradise & Dal Lake Houseboat",
      destination: "Kashmir",
      duration: "6 Nights / 7 Days",
      nights: 6,
      days: 7,
      rating: 4.9,
      reviewsCount: 310,
      price: 19999,
      originalPrice: 25999,
      image: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=800&q=80",
      description: "Stay in a traditional luxury Dal Lake houseboat, ride Shikaras, and wander the meadows of Gulmarg and Pahalgam.",
      highlights: ["Luxury Houseboat Stay", "Shikara Ride on Dal Lake", "Gulmarg Gondola Ride", "Pahalgam Betaab Valley"],
      itinerary: [
        { day: 1, title: "Arrival in Srinagar & Dal Lake", desc: "Welcome at Srinagar Airport. Transfer to traditional carved cedar houseboat. Sunset Shikara ride." },
        { day: 2, title: "Srinagar Mughal Gardens", desc: "Visit Nishat Bagh, Shalimar Bagh, Chashme Shahi, and Shankaracharya Temple." },
        { day: 3, title: "Gulmarg Meadow of Flowers", desc: "Day excursion to Gulmarg. Experience world's highest cable car Gondola up to Phase 2." },
        { day: 4, title: "Srinagar to Pahalgam Valley", desc: "Drive via saffron fields and Avantipur ruins to Pahalgam. Evening at Lidder River." },
        { day: 5, title: "Betaab & Aru Valley", desc: "Explore Betaab Valley and Chandanwari by local union cabs. Enjoy pony rides." },
        { day: 6, title: "Sonamarg - Meadow of Gold", desc: "Excursion to Sonamarg, gateway to Ladakh. View Thajiwas Glacier." },
        { day: 7, title: "Farewell Kashmir", desc: "Breakfast on houseboat, shopping for Pashmina and dry fruits, drop at Srinagar airport." }
      ],
      inclusions: ["1 Night Luxury Houseboat + 5 Nights Hotel", "Daily Buffet Breakfast & Dinner", "1-Hour Shikara Ride", "Dedicated AC Vehicle for all Transfers", "Toll, Parking, Driver allowances"],
      exclusions: ["Gondola Phase 2 tickets", "Pony ride charges", "Airfare"]
    },
    {
      id: 4,
      title: "Royal Rajasthan: Jaipur & Udaipur",
      destination: "Jaipur",
      duration: "5 Nights / 6 Days",
      nights: 5,
      days: 6,
      rating: 4.8,
      reviewsCount: 175,
      price: 16499,
      originalPrice: 21999,
      image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80",
      description: "Walk the footsteps of Maharajas through majestic Amber Fort, Hawa Mahal, Lake Pichola, and grand palaces.",
      highlights: ["Amber Fort Jeep Ride", "Hawa Mahal & City Palace", "Udaipur Lake Pichola Boat Cruise", "Chokhi Dhani Cultural Night"],
      itinerary: [
        { day: 1, title: "Arrival Jaipur", desc: "Transfer to heritage hotel. Evening visit to Birla Temple and Chokhi Dhani cultural village." },
        { day: 2, title: "Jaipur Forts & Palaces", desc: "Visit Amber Fort, Jal Mahal, City Palace, Jantar Mantar and Hawa Mahal." },
        { day: 3, title: "Jaipur to Jodhpur to Udaipur", desc: "Drive to Udaipur via scenic Ranakpur Jain Temples." },
        { day: 4, title: "Udaipur The City of Lakes", desc: "Visit City Palace, Saheliyon Ki Bari, and enjoy a sunset boat ride on Lake Pichola." },
        { day: 5, title: "Monsoon Palace & Bagore Ki Haveli", desc: "Sajjangarh Palace view and evening Dharohar dance show at Bagore Ki Haveli." },
        { day: 6, title: "Departure", desc: "Breakfast and drop at Udaipur Airport / Railway station." }
      ],
      inclusions: ["Heritage Hotel Accommodation", "Daily Breakfast", "Private AC Sedan throughout", "Boat Ride at Lake Pichola", "Chokhi Dhani Entry with Traditional Dinner"],
      exclusions: ["Camera/Monument entry fees", "Lunches", "Tips"]
    },
    {
      id: 5,
      title: "Kerala Backwaters & Munnar Hills",
      destination: "Kerala",
      duration: "5 Nights / 6 Days",
      nights: 5,
      days: 6,
      rating: 4.9,
      reviewsCount: 280,
      price: 18499,
      originalPrice: 24500,
      image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80",
      description: "Lush tea plantations in Munnar, wildlife in Thekkady, and a tranquil overnight stay on an Alleppey houseboat.",
      highlights: ["Munnar Tea Gardens", "Alleppey Houseboat Cruise", "Periyar Wildlife Sanctuary", "Kathakali & Kalaripayattu Show"],
      itinerary: [
        { day: 1, title: "Cochin to Munnar", desc: "Pickup from Cochin. Scenic drive past Cheeyappara waterfalls to Munnar tea country." },
        { day: 2, title: "Munnar Sightseeing", desc: "Visit Eravikulam National Park (Nilgiri Tahr), Tea Museum, Mattupetty Dam, Echo Point." },
        { day: 3, title: "Munnar to Thekkady", desc: "Drive to Thekkady. Spice plantation tour and evening martial arts show." },
        { day: 4, title: "Thekkady to Alleppey Houseboat", desc: "Board private traditional Kettuvallam houseboat. Cruise through palm-fringed canals with all meals." },
        { day: 5, title: "Alleppey to Marari Beach", desc: "Disembark and relax at quiet Marari beach resort." },
        { day: 6, title: "Departure Cochin", desc: "Visit Fort Kochi Chinese fishing nets and drop at airport." }
      ],
      inclusions: ["All meals on Houseboat", "Breakfast at Resorts", "Private AC Cab", "Spice Plantation Tour", "Houseboat Cruise"],
      exclusions: ["Airfare", "Personal expenses"]
    }
  ],
  hotels: [
    {
      id: 1,
      name: "The Grand Azure Resort & Spa",
      location: "Calangute, North Goa",
      city: "Goa",
      rating: 4.8,
      reviewsCount: 384,
      price: 4999,
      originalPrice: 7500,
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
      images: [
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80"
      ],
      facilities: ["Swimming Pool", "Free High-Speed WiFi", "Spa & Wellness", "Beach Access", "Fine Dining Restaurant", "Free Parking"],
      description: "Nestled along the golden sands of Calangute, The Grand Azure offers luxury suites with sea views, an infinity pool, and world-class Goan-Portuguese cuisine.",
      roomTypes: [
        { name: "Deluxe Pool View Room", price: 4999, capacity: "2 Adults, 1 Child", features: "King Bed, Balcony, Rain Shower, Free Breakfast" },
        { name: "Executive Sea Facing Suite", price: 7999, capacity: "2 Adults, 2 Children", features: "Oceanfront Balcony, Jacuzzi, Free Breakfast & High Tea" },
        { name: "Royal Beachfront Villa", price: 12999, capacity: "4 Adults", features: "Private Plunge Pool, 2 Bedrooms, Butler Service" }
      ]
    },
    {
      id: 2,
      name: "Highland Pine Peaks Resort",
      location: "Naggar Road, Manali",
      city: "Manali",
      rating: 4.9,
      reviewsCount: 420,
      price: 3899,
      originalPrice: 5500,
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80",
      images: [
        "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80"
      ],
      facilities: ["Snow Peak Balcony", "Central Heating", "Bonfire Garden", "Free WiFi", "Mountain Cafe", "Game Room"],
      description: "Surrounded by majestic deodar forests, Highland Pine Peaks features wooden-accented rooms with panoramic snow peak vistas and cozy fireplaces.",
      roomTypes: [
        { name: "Cedar Wood Deluxe", price: 3899, capacity: "2 Adults", features: "Valley View Balcony, Heated Beds, Breakfast Included" },
        { name: "Himalayan Family Suite", price: 6200, capacity: "4 Adults", features: "Duplex Layout, Attic Room, Fireplace" }
      ]
    },
    {
      id: 3,
      name: "Heritage Haveli Palace",
      location: "Old City, Udaipur",
      city: "Udaipur",
      rating: 4.7,
      reviewsCount: 295,
      price: 5499,
      originalPrice: 8000,
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
      images: [
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80"
      ],
      facilities: ["Rooftop Lake Restaurant", "Heritage Courtyard", "Swimming Pool", "Spa", "Free WiFi", "Folk Music Evenings"],
      description: "A 200-year-old restored royal haveli situated right on the banks of Lake Pichola. Marvel at jharokha arches, stained glass, and tranquil lake views.",
      roomTypes: [
        { name: "Royal Heritage Room", price: 5499, capacity: "2 Adults", features: "Courtyard View, Antique Furnishings, Breakfast Included" },
        { name: "Pichola Lake Suite", price: 8999, capacity: "2 Adults, 1 Child", features: "Direct Lake View Jharokha, Marble Bath, Candlelight Dinner" }
      ]
    },
    {
      id: 4,
      name: "The Oberoi Splendor & Suites",
      location: "Marine Lines, Mumbai",
      city: "Mumbai",
      rating: 4.9,
      reviewsCount: 512,
      price: 8999,
      originalPrice: 13000,
      image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80",
      images: [
        "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80"
      ],
      facilities: ["Queen's Necklace View", "Michelin Star Dining", "24/7 Gym", "Infinity Pool", "Valet Parking", "Airport Shuttle"],
      description: "Unrivaled luxury on Marine Drive overlooking the Arabian Sea. Modern metropolitan elegance, 24-hour butler service, and signature dining.",
      roomTypes: [
        { name: "Ocean Horizon Deluxe", price: 8999, capacity: "2 Adults", features: "Full Sea View, Luxury Marble Tub, Breakfast" },
        { name: "Presidential Marine Suite", price: 18999, capacity: "2 Adults, 2 Children", features: "Panoramic Curve Glass View, Private Bar, Airport Transfer" }
      ]
    },
    {
      id: 5,
      name: "Emerald Green Backwater Retreat",
      location: "Kumarakom, Kerala",
      city: "Kerala",
      rating: 4.8,
      reviewsCount: 210,
      price: 6200,
      originalPrice: 9000,
      image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80",
      images: [
        "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80"
      ],
      facilities: ["Ayurvedic Wellness Spa", "Private Lake Canal", "Eco Pool", "Traditional Kerala Cuisine", "Yoga Pavilion"],
      description: "Tranquil waterfront luxury spread across 10 acres of palm groves and lotus ponds. Rejuvenate with authentic Ayurvedic therapies.",
      roomTypes: [
        { name: "Heritage Lake Cottage", price: 6200, capacity: "2 Adults", features: "Open-to-sky shower, Private Veranda, Organic Breakfast" },
        { name: "Private Pool Villa", price: 11500, capacity: "2 Adults", features: "Plunge Pool, Backwater deck, Ayurvedic Massage Voucher" }
      ]
    }
  ],
  flights: [
    { id: 1, airline: "IndiGo", flightNo: "6E-2041", from: "DEL", fromCity: "New Delhi", to: "GOI", toCity: "Goa", depTime: "06:15", arrTime: "08:50", duration: "2h 35m", stops: "Non-stop", price: 4899 },
    { id: 2, airline: "Air India", flightNo: "AI-883", from: "DEL", fromCity: "New Delhi", to: "BOM", toCity: "Mumbai", depTime: "09:00", arrTime: "11:15", duration: "2h 15m", stops: "Non-stop", price: 5299 },
    { id: 3, airline: "Vistara", flightNo: "UK-992", from: "BOM", fromCity: "Mumbai", to: "GOI", toCity: "Goa", depTime: "14:20", arrTime: "15:35", duration: "1h 15m", stops: "Non-stop", price: 3799 },
    { id: 4, airline: "Akasa Air", flightNo: "QP-1304", from: "BLR", fromCity: "Bengaluru", to: "DEL", toCity: "New Delhi", depTime: "17:40", arrTime: "20:30", duration: "2h 50m", stops: "Non-stop", price: 4699 },
    { id: 5, airline: "SpiceJet", flightNo: "SG-8192", from: "DEL", fromCity: "New Delhi", to: "SXR", toCity: "Srinagar", depTime: "11:30", arrTime: "13:00", duration: "1h 30m", stops: "Non-stop", price: 6499 }
  ],
  trains: [
    { id: 1, trainNo: "12004", name: "Lucknow Swarna Shatabdi", from: "New Delhi (NDLS)", to: "Lucknow (LKO)", depTime: "06:10", arrTime: "12:40", duration: "6h 30m", classes: [{ type: "CC", price: 1165, seats: "Available-42" }, { type: "EC", price: 2125, seats: "Available-14" }] },
    { id: 2, trainNo: "12952", name: "Mumbai Rajdhani Express", from: "New Delhi (NDLS)", to: "Mumbai Central (MMCT)", depTime: "16:55", arrTime: "08:35", duration: "15h 40m", classes: [{ type: "3A", price: 2450, seats: "Available-28" }, { type: "2A", price: 3480, seats: "Available-16" }, { type: "1A", price: 4950, seats: "Available-04" }] },
    { id: 3, trainNo: "22436", name: "Vande Bharat Express", from: "New Delhi (NDLS)", to: "Varanasi (BSB)", depTime: "06:00", arrTime: "14:00", duration: "8h 00m", classes: [{ type: "CC", price: 1750, seats: "Available-85" }, { type: "EC", price: 3300, seats: "Available-18" }] },
    { id: 4, trainNo: "12414", name: "Jammu Rajdhani Express", from: "New Delhi (NDLS)", to: "Jammu Tawi (JAT)", depTime: "20:40", arrTime: "05:00", duration: "8h 20m", classes: [{ type: "3A", price: 1890, seats: "Available-35" }, { type: "2A", price: 2750, seats: "Available-12" }] }
  ],
  buses: [
    { id: 1, operator: "Zingbus Electric", busType: "Volvo Multi-Axle AC Sleeper (2+1)", from: "Delhi", to: "Manali", depTime: "20:30", arrTime: "09:00", duration: "12h 30m", rating: 4.7, seatsLeft: 8, price: 1299 },
    { id: 2, operator: "IntrCity SmartBus", busType: "Bharat Benz AC Seater (2+2)", from: "Delhi", to: "Jaipur", depTime: "07:00", arrTime: "12:30", duration: "5h 30m", rating: 4.8, seatsLeft: 16, price: 549 },
    { id: 3, operator: "VRL Travels", busType: "Scania AC Multi-Axle Sleeper", from: "Mumbai", to: "Goa", depTime: "21:00", arrTime: "08:30", duration: "11h 30m", rating: 4.6, seatsLeft: 12, price: 1499 },
    { id: 4, operator: "KSRTC Swift", busType: "Airavat Club Class AC", from: "Bengaluru", to: "Kochi", depTime: "21:30", arrTime: "07:00", duration: "9h 30m", rating: 4.9, seatsLeft: 19, price: 1150 }
  ],
  cabs: [
    { id: 1, carType: "Hatchback", model: "WagonR / Tiago or similar", seating: "4 Passengers + 1 Bag", rating: 4.7, pricePerKm: 11, baseFare: 1499, eta: "10 mins" },
    { id: 2, carType: "Sedan", model: "Dzire / Etios or similar", seating: "4 Passengers + 2 Bags", rating: 4.9, pricePerKm: 13, baseFare: 1899, eta: "8 mins" },
    { id: 3, carType: "SUV", model: "Ertiga / Carens or similar", seating: "6 Passengers + 3 Bags", rating: 4.8, pricePerKm: 18, baseFare: 2699, eta: "15 mins" },
    { id: 4, carType: "Prime Innova", model: "Innova Crysta Luxury", seating: "7 Passengers + 4 Bags", rating: 4.9, pricePerKm: 22, baseFare: 3499, eta: "12 mins" }
  ],
  offers: [
    { code: "WANDAR20", title: "Flat 20% Off on Hotels", desc: "Use code WANDAR20 to save up to ₹2,000 on luxury hotels.", discount: 20, maxDiscount: 2000, minBooking: 3000 },
    { code: "FIRST500", title: "Flat ₹500 Off First Trip", desc: "Special welcome voucher for new WandarLust travelers.", discount: 500, type: "flat", minBooking: 2000 },
    { code: "HOLIDAY15", title: "15% Off Holiday Packages", desc: "Save up to ₹4,000 on all family & couple holiday packages.", discount: 15, maxDiscount: 4000, minBooking: 10000 },
    { code: "FLYSMART", title: "Up to ₹1,200 Off Flights", desc: "Instant discount on domestic flight bookings across India.", discount: 10, maxDiscount: 1200, minBooking: 3500 }
  ]
};

// API Client Helper
const api = {
  // Generic Fetch with Authorization Header
  async request(endpoint, options = {}) {
    const token = localStorage.getItem('wandarlust_token');
    const headers = {
      'Content-Type': 'application/json',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
      ...(options.headers || {})
    };

    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `API error: ${response.status}`);
      }

      return await response.json();
    } catch (err) {
      console.warn(`Backend API not responding or endpoint ${endpoint} unavailable, using smart local fallback:`, err.message);
      return this.handleFallback(endpoint, options);
    }
  },

  // Fallback simulator for offline or standalone frontend demo
  handleFallback(endpoint, options) {
    const method = options.method || 'GET';
    const body = options.body ? JSON.parse(options.body) : {};

    // Auth Fallbacks
    if (endpoint === '/users/login' && method === 'POST') {
      const { email, password } = body;
      if (email === 'admin@wandarlust.com') {
        const user = { id: 1, name: "Admin Manager", email: "admin@wandarlust.com", mobile: "9876543210", role: "admin" };
        const token = "mock-admin-token-" + Date.now();
        return { success: true, token, user };
      }
      const user = { id: 2, name: email.split('@')[0] || "Traveler", email, mobile: "9876543211", role: "user" };
      const token = "mock-user-token-" + Date.now();
      return { success: true, token, user };
    }

    if (endpoint === '/users/register' && method === 'POST') {
      const user = { id: Date.now(), name: body.name || "New Explorer", email: body.email, mobile: body.mobile, role: "user" };
      const token = "mock-registered-token-" + Date.now();
      return { success: true, message: "Registration successful!", token, user };
    }

    // Destinations
    if (endpoint.startsWith('/destinations')) {
      return { success: true, data: MOCK_DATA.destinations };
    }

    // Hotels
    if (endpoint === '/hotels' || endpoint.startsWith('/hotels?')) {
      return { success: true, data: MOCK_DATA.hotels };
    }
    if (endpoint.match(/^\/hotels\/\d+$/)) {
      const id = parseInt(endpoint.split('/')[2]);
      const hotel = MOCK_DATA.hotels.find(h => h.id === id) || MOCK_DATA.hotels[0];
      return { success: true, data: hotel };
    }

    // Packages
    if (endpoint === '/packages' || endpoint.startsWith('/packages?')) {
      return { success: true, data: MOCK_DATA.packages };
    }
    if (endpoint.match(/^\/packages\/\d+$/)) {
      const id = parseInt(endpoint.split('/')[2]);
      const pkg = MOCK_DATA.packages.find(p => p.id === id) || MOCK_DATA.packages[0];
      return { success: true, data: pkg };
    }

    // Flights, Trains, Buses, Cabs
    if (endpoint.startsWith('/flights')) return { success: true, data: MOCK_DATA.flights };
    if (endpoint.startsWith('/trains')) return { success: true, data: MOCK_DATA.trains };
    if (endpoint.startsWith('/buses')) return { success: true, data: MOCK_DATA.buses };
    if (endpoint.startsWith('/cabs')) return { success: true, data: MOCK_DATA.cabs };

    // Bookings
    if (endpoint === '/bookings' && method === 'POST') {
      const existingBookings = JSON.parse(localStorage.getItem('wandarlust_my_bookings') || '[]');
      const newBooking = {
        id: 'WL-' + Math.floor(100000 + Math.random() * 900000),
        bookingType: body.bookingType || 'Hotel',
        title: body.title || 'Tour Booking',
        destination: body.destination || 'India',
        travelDate: body.travelDate || new Date().toISOString().split('T')[0],
        guests: body.guests || 2,
        customerName: body.customerName,
        customerEmail: body.customerEmail,
        customerPhone: body.customerPhone,
        totalAmount: body.totalAmount,
        paymentStatus: 'Paid',
        bookingStatus: 'Confirmed',
        createdAt: new Date().toISOString()
      };
      existingBookings.unshift(newBooking);
      localStorage.setItem('wandarlust_my_bookings', JSON.stringify(existingBookings));
      return { success: true, message: "Booking confirmed successfully!", data: newBooking };
    }

    if (endpoint === '/bookings' || endpoint === '/bookings/my-trips') {
      let bookings = JSON.parse(localStorage.getItem('wandarlust_my_bookings') || 'null');
      if (!bookings) {
        bookings = [
          {
            id: 'WL-784210',
            bookingType: 'Hotel',
            title: 'The Grand Azure Resort & Spa',
            destination: 'Goa',
            travelDate: '2026-11-15',
            guests: 2,
            customerName: 'Aarav Sharma',
            totalAmount: 9998,
            paymentStatus: 'Paid',
            bookingStatus: 'Confirmed',
            createdAt: '2026-10-01'
          },
          {
            id: 'WL-629104',
            bookingType: 'Package',
            title: 'Manali Adventure & Solang Valley',
            destination: 'Manali',
            travelDate: '2026-08-20',
            guests: 2,
            totalAmount: 31998,
            paymentStatus: 'Paid',
            bookingStatus: 'Completed',
            createdAt: '2026-08-01'
          }
        ];
        localStorage.setItem('wandarlust_my_bookings', JSON.stringify(bookings));
      }
      return { success: true, data: bookings };
    }

    // Cancel booking
    if (endpoint.match(/^\/bookings\/cancel\/\w+$/) || (endpoint.startsWith('/bookings/') && method === 'PATCH')) {
      const bookings = JSON.parse(localStorage.getItem('wandarlust_my_bookings') || '[]');
      const parts = endpoint.split('/');
      const id = parts[parts.length - 1];
      const found = bookings.find(b => b.id === id);
      if (found) {
        found.bookingStatus = 'Cancelled';
        localStorage.setItem('wandarlust_my_bookings', JSON.stringify(bookings));
      }
      return { success: true, message: "Booking cancelled successfully" };
    }

    // Wishlist
    if (endpoint.startsWith('/wishlist')) {
      const saved = JSON.parse(localStorage.getItem('wandarlust_wishlist') || '[]');
      return { success: true, data: saved };
    }

    // Admin Stats
    if (endpoint === '/admin/stats') {
      return {
        success: true,
        data: {
          totalUsers: 1420,
          totalHotels: 48,
          totalPackages: 24,
          totalBookings: 865,
          totalRevenue: 3450000,
          recentBookings: [
            { id: 'WL-912384', user: 'Rahul Verma', type: 'Package', destination: 'Kashmir Paradise', amount: 39998, status: 'Confirmed', date: '2026-10-05' },
            { id: 'WL-912383', user: 'Pooja Iyer', type: 'Hotel', destination: 'Grand Azure Resort, Goa', amount: 9998, status: 'Confirmed', date: '2026-10-04' },
            { id: 'WL-912382', user: 'Vikram Singh', type: 'Flight', destination: 'DEL -> GOI (IndiGo)', amount: 9798, status: 'Confirmed', date: '2026-10-04' },
            { id: 'WL-912381', user: 'Ananya Sen', type: 'Package', destination: 'Kerala Backwaters', amount: 36998, status: 'Completed', date: '2026-10-02' },
            { id: 'WL-912380', user: 'Kunal Patel', type: 'Hotel', destination: 'Heritage Haveli Udaipur', amount: 10998, status: 'Cancelled', date: '2026-10-01' }
          ]
        }
      };
    }

    return { success: true, data: [] };
  }
};

window.WandarLustAPI = api;
window.MOCK_DATA = MOCK_DATA;
