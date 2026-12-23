-- ============================================================================
-- WandarLust - Planning for You, Memories for Life
-- Complete MySQL Database Schema & Realistic Demo Dataset
-- Compatible with MySQL 5.7+, MySQL 8.0+, MariaDB, and MySQL Workbench
-- ============================================================================

CREATE DATABASE IF NOT EXISTS `wandarlust_db` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `wandarlust_db`;

-- Drop existing tables in reverse foreign-key order
DROP TABLE IF EXISTS `payments`;
DROP TABLE IF EXISTS `reviews`;
DROP TABLE IF EXISTS `wishlist`;
DROP TABLE IF EXISTS `bookings`;
DROP TABLE IF EXISTS `train_classes`;
DROP TABLE IF EXISTS `trains`;
DROP TABLE IF EXISTS `flights`;
DROP TABLE IF EXISTS `buses`;
DROP TABLE IF EXISTS `cabs`;
DROP TABLE IF EXISTS `package_itinerary`;
DROP TABLE IF EXISTS `holiday_packages`;
DROP TABLE IF EXISTS `hotel_rooms`;
DROP TABLE IF EXISTS `hotels`;
DROP TABLE IF EXISTS `destinations`;
DROP TABLE IF EXISTS `users`;

-- ----------------------------------------------------------------------------
-- 1. USERS TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE `users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL,
  `email` VARCHAR(150) NOT NULL UNIQUE,
  `mobile` VARCHAR(20) DEFAULT NULL,
  `password` VARCHAR(255) NOT NULL,
  `role` ENUM('user', 'admin') DEFAULT 'user',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_users_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Demo Users (Password: Admin@123 for admin, Traveler@123 for travelers)
INSERT INTO `users` (`id`, `name`, `email`, `mobile`, `password`, `role`) VALUES
(1, 'Admin Manager', 'admin@wandarlust.com', '9876543210', '$2a$10$w6yZ9b1q3q7Jt7l0.e6tLeP7Fq9Gz3L2W/h0XvE7Kj1p5m2n3p4q5', 'admin'),
(2, 'Aarav Sharma', 'aarav@example.com', '9876543211', '$2a$10$w6yZ9b1q3q7Jt7l0.e6tLeP7Fq9Gz3L2W/h0XvE7Kj1p5m2n3p4q5', 'user'),
(3, 'Pooja Iyer', 'pooja@example.com', '9876543212', '$2a$10$w6yZ9b1q3q7Jt7l0.e6tLeP7Fq9Gz3L2W/h0XvE7Kj1p5m2n3p4q5', 'user'),
(4, 'Vikram Singh', 'vikram@example.com', '9876543213', '$2a$10$w6yZ9b1q3q7Jt7l0.e6tLeP7Fq9Gz3L2W/h0XvE7Kj1p5m2n3p4q5', 'user'),
(5, 'Ananya Sen', 'ananya@example.com', '9876543214', '$2a$10$w6yZ9b1q3q7Jt7l0.e6tLeP7Fq9Gz3L2W/h0XvE7Kj1p5m2n3p4q5', 'user');

-- ----------------------------------------------------------------------------
-- 2. DESTINATIONS TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE `destinations` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL,
  `tagline` VARCHAR(255) NOT NULL,
  `price` DECIMAL(10,2) NOT NULL DEFAULT 9999.00,
  `image` VARCHAR(500) NOT NULL,
  `rating` DECIMAL(2,1) DEFAULT 4.8,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `destinations` (`id`, `name`, `tagline`, `price`, `image`, `rating`) VALUES
(1, 'Goa', 'Sun, Sand & Vibrant Nightlife', 12999.00, 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80', 4.8),
(2, 'Manali', 'Snowy Peaks & Alpine Thrills', 15999.00, 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80', 4.9),
(3, 'Kashmir', 'Paradise on Earth & Dal Lake', 19999.00, 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=800&q=80', 4.9),
(4, 'Jaipur', 'The Royal Pink City & Forts', 9999.00, 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80', 4.7),
(5, 'Kerala', 'Gods Own Country & Backwaters', 17499.00, 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80', 4.8),
(6, 'Udaipur', 'Lakes, Palaces & Romance', 14500.00, 'https://images.unsplash.com/photo-1585123388867-3bfe6dd4bdbf?auto=format&fit=crop&w=800&q=80', 4.7),
(7, 'Mumbai', 'City of Dreams & Marine Drive', 8999.00, 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=800&q=80', 4.6),
(8, 'Delhi', 'Historic Monuments & Flavors', 7999.00, 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=800&q=80', 4.6);

-- ----------------------------------------------------------------------------
-- 3. HOTELS TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE `hotels` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `destination_id` INT DEFAULT NULL,
  `name` VARCHAR(150) NOT NULL,
  `city` VARCHAR(100) NOT NULL,
  `location` VARCHAR(255) NOT NULL,
  `price` DECIMAL(10,2) NOT NULL,
  `rating` DECIMAL(2,1) DEFAULT 4.5,
  `reviews_count` INT DEFAULT 120,
  `image` VARCHAR(500) NOT NULL,
  `facilities` TEXT DEFAULT NULL,
  `description` TEXT DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`destination_id`) REFERENCES `destinations`(`id`) ON DELETE SET NULL,
  INDEX `idx_hotels_city` (`city`),
  INDEX `idx_hotels_price` (`price`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `hotels` (`id`, `destination_id`, `name`, `city`, `location`, `price`, `rating`, `reviews_count`, `image`, `facilities`, `description`) VALUES
(1, 1, 'The Grand Azure Resort & Spa', 'Goa', 'Calangute, North Goa', 4999.00, 4.8, 384, 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80', 'Swimming Pool, Free High-Speed WiFi, Spa & Wellness, Beach Access, Fine Dining Restaurant, Free Parking', 'Nestled along the golden sands of Calangute, The Grand Azure offers luxury suites with sea views, an infinity pool, and world-class Goan-Portuguese cuisine.'),
(2, 2, 'Highland Pine Peaks Resort', 'Manali', 'Naggar Road, Manali', 3899.00, 4.9, 420, 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80', 'Snow Peak Balcony, Central Heating, Bonfire Garden, Free WiFi, Mountain Cafe', 'Surrounded by majestic deodar forests, Highland Pine Peaks features wooden-accented rooms with panoramic snow peak vistas and cozy fireplaces.'),
(3, 6, 'Heritage Haveli Palace', 'Udaipur', 'Old City, Udaipur', 5499.00, 4.7, 295, 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80', 'Rooftop Lake Restaurant, Heritage Courtyard, Swimming Pool, Spa, Free WiFi', 'A 200-year-old restored royal haveli situated right on the banks of Lake Pichola with majestic views of City Palace.'),
(4, 7, 'The Oberoi Splendor & Suites', 'Mumbai', 'Marine Lines, Mumbai', 8999.00, 4.9, 512, 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80', 'Queens Necklace View, Michelin Star Dining, 24/7 Gym, Infinity Pool, Valet Parking', 'Unrivaled luxury on Marine Drive overlooking the Arabian Sea with contemporary design and 24-hour butler assistance.'),
(5, 5, 'Emerald Green Backwater Retreat', 'Kerala', 'Kumarakom, Kerala', 6200.00, 4.8, 210, 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80', 'Ayurvedic Wellness Spa, Private Lake Canal, Eco Pool, Traditional Kerala Cuisine', 'Tranquil waterfront luxury spread across 10 acres of palm groves and lotus ponds with authentic Ayurvedic therapies.');

-- ----------------------------------------------------------------------------
-- 4. HOTEL ROOMS TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE `hotel_rooms` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `hotel_id` INT NOT NULL,
  `name` VARCHAR(100) NOT NULL,
  `price` DECIMAL(10,2) NOT NULL,
  `capacity` VARCHAR(50) DEFAULT '2 Adults',
  `features` VARCHAR(255) DEFAULT NULL,
  FOREIGN KEY (`hotel_id`) REFERENCES `hotels`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `hotel_rooms` (`hotel_id`, `name`, `price`, `capacity`, `features`) VALUES
(1, 'Deluxe Pool View Room', 4999.00, '2 Adults, 1 Child', 'King Bed, Balcony, Rain Shower, Free Breakfast'),
(1, 'Executive Sea Facing Suite', 7999.00, '2 Adults, 2 Children', 'Oceanfront Balcony, Jacuzzi, Free Breakfast & High Tea'),
(2, 'Cedar Wood Deluxe', 3899.00, '2 Adults', 'Valley View Balcony, Heated Beds, Breakfast Included'),
(2, 'Himalayan Family Suite', 6200.00, '4 Adults', 'Duplex Layout, Attic Room, Fireplace'),
(3, 'Royal Heritage Room', 5499.00, '2 Adults', 'Courtyard View, Antique Furnishings, Breakfast Included'),
(3, 'Pichola Lake Suite', 8999.00, '2 Adults, 1 Child', 'Direct Lake View Jharokha, Marble Bath, Candlelight Dinner');

-- ----------------------------------------------------------------------------
-- 5. HOLIDAY PACKAGES TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE `holiday_packages` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `destination_id` INT DEFAULT NULL,
  `title` VARCHAR(150) NOT NULL,
  `destination` VARCHAR(100) NOT NULL,
  `duration` VARCHAR(50) NOT NULL,
  `price` DECIMAL(10,2) NOT NULL,
  `rating` DECIMAL(2,1) DEFAULT 4.8,
  `reviews_count` INT DEFAULT 150,
  `image` VARCHAR(500) NOT NULL,
  `description` TEXT NOT NULL,
  `highlights` TEXT DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`destination_id`) REFERENCES `destinations`(`id`) ON DELETE SET NULL,
  INDEX `idx_packages_dest` (`destination`),
  INDEX `idx_packages_price` (`price`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `holiday_packages` (`id`, `destination_id`, `title`, `destination`, `duration`, `price`, `rating`, `reviews_count`, `image`, `description`, `highlights`) VALUES
(1, 1, 'Goa Escape & Beach Bliss', 'Goa', '4 Nights / 5 Days', 12999.00, 4.8, 142, 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80', 'Relax by pristine beaches, savor authentic seafood, witness stunning sunsets, and experience famous beach shacks.', 'North & South Goa Tour, Candlelight Dinner, Water Sports Voucher, Daily Breakfast'),
(2, 2, 'Manali Adventure & Solang Valley', 'Manali', '5 Nights / 6 Days', 15999.00, 4.9, 230, 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80', 'Experience breathtaking snow peaks, paragliding in Solang Valley, cozy mountain cafes, and sacred hot springs.', 'Solang Valley Adventure, Rohtang Pass Sightseeing, Hadimba Temple, Kasol Excursion'),
(3, 3, 'Kashmir Paradise & Dal Lake Houseboat', 'Kashmir', '6 Nights / 7 Days', 19999.00, 4.9, 310, 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=800&q=80', 'Stay in a traditional luxury Dal Lake houseboat, ride Shikaras, and wander the meadows of Gulmarg and Pahalgam.', 'Luxury Houseboat Stay, Shikara Ride on Dal Lake, Gulmarg Gondola Ride, Pahalgam Betaab Valley'),
(4, 4, 'Royal Rajasthan: Jaipur & Udaipur', 'Jaipur', '5 Nights / 6 Days', 16499.00, 4.8, 175, 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80', 'Walk the footsteps of Maharajas through majestic Amber Fort, Hawa Mahal, Lake Pichola, and grand palaces.', 'Amber Fort Jeep Ride, Hawa Mahal & City Palace, Udaipur Lake Pichola Boat Cruise, Chokhi Dhani Dinner'),
(5, 5, 'Kerala Backwaters & Munnar Hills', 'Kerala', '5 Nights / 6 Days', 18499.00, 4.9, 280, 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80', 'Lush tea plantations in Munnar, wildlife in Thekkady, and a tranquil overnight stay on an Alleppey houseboat.', 'Munnar Tea Gardens, Alleppey Houseboat Cruise, Periyar Wildlife Sanctuary, Kathakali Show');

-- ----------------------------------------------------------------------------
-- 6. PACKAGE ITINERARY TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE `package_itinerary` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `package_id` INT NOT NULL,
  `day_number` INT NOT NULL,
  `title` VARCHAR(150) NOT NULL,
  `description` TEXT NOT NULL,
  FOREIGN KEY (`package_id`) REFERENCES `holiday_packages`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `package_itinerary` (`package_id`, `day_number`, `title`, `description`) VALUES
(1, 1, 'Arrival in Goa & Beach Leisure', 'Arrive at Goa Airport/Station, transfer to your resort. Spend evening relaxing at Calangute beach.'),
(1, 2, 'North Goa Heritage & Shacks', 'Visit Aguada Fort, Chapora Fort, and explore Baga Beach shacks with complimentary water sports.'),
(1, 3, 'South Goa Cultural Exploration', 'Explore Old Goa Basilicas, Mangueshi Temple, and enjoy an evening sunset cruise on Mandovi River.'),
(1, 4, 'Dudhsagar Falls / Island Trip', 'Optional day trip to Dudhsagar Waterfalls and spice plantation with lunch.'),
(1, 5, 'Departure with Sweet Memories', 'Breakfast at hotel, free time for souvenir shopping at Anjuna flea market, departure transfer.'),
(2, 1, 'Delhi to Manali Overnight Volvo', 'Board comfortable AC Volvo coach from Delhi to Manali.'),
(2, 2, 'Arrival & Manali Local Sightseeing', 'Check-in at mountain resort. Visit Hadimba Temple, Vashisht Hot Springs, and Mall Road.'),
(2, 3, 'Solang Valley Snow Adventure', 'Exciting day at Solang Valley. Enjoy zorbing, quad biking, and cable car ride.'),
(2, 4, 'Atal Tunnel & Sissu Excursion', 'Drive through Atal Tunnel into Lahaul Valley. Explore frozen waterfalls and snowy landscapes.');

-- ----------------------------------------------------------------------------
-- 7. FLIGHTS TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE `flights` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `airline` VARCHAR(100) NOT NULL,
  `flight_no` VARCHAR(20) NOT NULL,
  `from_code` VARCHAR(10) NOT NULL,
  `from_city` VARCHAR(100) NOT NULL,
  `to_code` VARCHAR(10) NOT NULL,
  `to_city` VARCHAR(100) NOT NULL,
  `dep_time` VARCHAR(10) NOT NULL,
  `arr_time` VARCHAR(10) NOT NULL,
  `duration` VARCHAR(20) NOT NULL,
  `stops` VARCHAR(20) DEFAULT 'Non-stop',
  `price` DECIMAL(10,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `flights` (`id`, `airline`, `flight_no`, `from_code`, `from_city`, `to_code`, `to_city`, `dep_time`, `arr_time`, `duration`, `stops`, `price`) VALUES
(1, 'IndiGo', '6E-2041', 'DEL', 'New Delhi', 'GOI', 'Goa', '06:15', '08:50', '2h 35m', 'Non-stop', 4899.00),
(2, 'Air India', 'AI-883', 'DEL', 'New Delhi', 'BOM', 'Mumbai', '09:00', '11:15', '2h 15m', 'Non-stop', 5299.00),
(3, 'Vistara', 'UK-992', 'BOM', 'Mumbai', 'GOI', 'Goa', '14:20', '15:35', '1h 15m', 'Non-stop', 3799.00),
(4, 'Akasa Air', 'QP-1304', 'BLR', 'Bengaluru', 'DEL', 'New Delhi', '17:40', '20:30', '2h 50m', 'Non-stop', 4699.00),
(5, 'SpiceJet', 'SG-8192', 'DEL', 'New Delhi', 'SXR', 'Srinagar', '11:30', '13:00', '1h 30m', 'Non-stop', 6499.00);

-- ----------------------------------------------------------------------------
-- 8. TRAINS TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE `trains` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `train_no` VARCHAR(20) NOT NULL,
  `name` VARCHAR(150) NOT NULL,
  `from_station` VARCHAR(100) NOT NULL,
  `to_station` VARCHAR(100) NOT NULL,
  `dep_time` VARCHAR(10) NOT NULL,
  `arr_time` VARCHAR(10) NOT NULL,
  `duration` VARCHAR(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `trains` (`id`, `train_no`, `name`, `from_station`, `to_station`, `dep_time`, `arr_time`, `duration`) VALUES
(1, '12004', 'Lucknow Swarna Shatabdi', 'New Delhi (NDLS)', 'Lucknow (LKO)', '06:10', '12:40', '6h 30m'),
(2, '12952', 'Mumbai Rajdhani Express', 'New Delhi (NDLS)', 'Mumbai Central (MMCT)', '16:55', '08:35', '15h 40m'),
(3, '22436', 'Vande Bharat Express', 'New Delhi (NDLS)', 'Varanasi (BSB)', '06:00', '14:00', '8h 00m'),
(4, '12414', 'Jammu Rajdhani Express', 'New Delhi (NDLS)', 'Jammu Tawi (JAT)', '20:40', '05:00', '8h 20m');

-- ----------------------------------------------------------------------------
-- 9. TRAIN CLASSES TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE `train_classes` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `train_id` INT NOT NULL,
  `class_type` VARCHAR(10) NOT NULL,
  `price` DECIMAL(10,2) NOT NULL,
  `seats_available` VARCHAR(50) DEFAULT 'Available-20',
  FOREIGN KEY (`train_id`) REFERENCES `trains`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `train_classes` (`train_id`, `class_type`, `price`, `seats_available`) VALUES
(1, 'CC', 1165.00, 'Available-42'),
(1, 'EC', 2125.00, 'Available-14'),
(2, '3A', 2450.00, 'Available-28'),
(2, '2A', 3480.00, 'Available-16'),
(2, '1A', 4950.00, 'Available-04'),
(3, 'CC', 1750.00, 'Available-85'),
(3, 'EC', 3300.00, 'Available-18');

-- ----------------------------------------------------------------------------
-- 10. BUSES TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE `buses` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `operator` VARCHAR(100) NOT NULL,
  `bus_type` VARCHAR(100) NOT NULL,
  `from_city` VARCHAR(100) NOT NULL,
  `to_city` VARCHAR(100) NOT NULL,
  `dep_time` VARCHAR(10) NOT NULL,
  `arr_time` VARCHAR(10) NOT NULL,
  `duration` VARCHAR(20) NOT NULL,
  `rating` DECIMAL(2,1) DEFAULT 4.7,
  `seats_left` INT DEFAULT 12,
  `price` DECIMAL(10,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `buses` (`id`, `operator`, `bus_type`, `from_city`, `to_city`, `dep_time`, `arr_time`, `duration`, `rating`, `seats_left`, `price`) VALUES
(1, 'Zingbus Electric', 'Volvo Multi-Axle AC Sleeper (2+1)', 'Delhi', 'Manali', '20:30', '09:00', '12h 30m', 4.7, 8, 1299.00),
(2, 'IntrCity SmartBus', 'Bharat Benz AC Seater (2+2)', 'Delhi', 'Jaipur', '07:00', '12:30', '5h 30m', 4.8, 16, 549.00),
(3, 'VRL Travels', 'Scania AC Multi-Axle Sleeper', 'Mumbai', 'Goa', '21:00', '08:30', '11h 30m', 4.6, 12, 1499.00),
(4, 'KSRTC Swift', 'Airavat Club Class AC', 'Bengaluru', 'Kochi', '21:30', '07:00', '9h 30m', 4.9, 19, 1150.00);

-- ----------------------------------------------------------------------------
-- 11. CABS TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE `cabs` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `car_type` VARCHAR(50) NOT NULL,
  `model` VARCHAR(100) NOT NULL,
  `seating` VARCHAR(50) NOT NULL,
  `rating` DECIMAL(2,1) DEFAULT 4.8,
  `price_per_km` DECIMAL(6,2) NOT NULL,
  `base_fare` DECIMAL(10,2) NOT NULL,
  `eta` VARCHAR(20) DEFAULT '10 mins'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `cabs` (`id`, `car_type`, `model`, `seating`, `rating`, `price_per_km`, `base_fare`, `eta`) VALUES
(1, 'Hatchback', 'WagonR / Tiago or similar', '4 Passengers + 1 Bag', 4.7, 11.00, 1499.00, '10 mins'),
(2, 'Sedan', 'Dzire / Etios or similar', '4 Passengers + 2 Bags', 4.9, 13.00, 1899.00, '8 mins'),
(3, 'SUV', 'Ertiga / Carens or similar', '6 Passengers + 3 Bags', 4.8, 18.00, 2699.00, '15 mins'),
(4, 'Prime Innova', 'Innova Crysta Luxury', '7 Passengers + 4 Bags', 4.9, 22.00, 3499.00, '12 mins');

-- ----------------------------------------------------------------------------
-- 12. BOOKINGS TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE `bookings` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `booking_reference` VARCHAR(50) NOT NULL UNIQUE,
  `user_id` INT DEFAULT NULL,
  `booking_type` VARCHAR(50) NOT NULL,
  `title` VARCHAR(200) NOT NULL,
  `destination` VARCHAR(150) NOT NULL,
  `travel_date` DATE NOT NULL,
  `guests` INT DEFAULT 1,
  `customer_name` VARCHAR(100) NOT NULL,
  `customer_email` VARCHAR(150) NOT NULL,
  `customer_phone` VARCHAR(20) NOT NULL,
  `total_amount` DECIMAL(10,2) NOT NULL,
  `payment_method` VARCHAR(50) DEFAULT 'UPI',
  `payment_status` ENUM('Pending', 'Paid', 'Refunded', 'Failed') DEFAULT 'Paid',
  `booking_status` ENUM('Confirmed', 'Completed', 'Cancelled') DEFAULT 'Confirmed',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE SET NULL,
  INDEX `idx_bookings_ref` (`booking_reference`),
  INDEX `idx_bookings_user` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `bookings` (`id`, `booking_reference`, `user_id`, `booking_type`, `title`, `destination`, `travel_date`, `guests`, `customer_name`, `customer_email`, `customer_phone`, `total_amount`, `payment_method`, `payment_status`, `booking_status`) VALUES
(1, 'WL-784210', 2, 'Hotel', 'The Grand Azure Resort & Spa', 'Goa', '2026-11-15', 2, 'Aarav Sharma', 'aarav@example.com', '9876543211', 9998.00, 'UPI', 'Paid', 'Confirmed'),
(2, 'WL-629104', 2, 'Package', 'Manali Adventure & Solang Valley', 'Manali', '2026-08-20', 2, 'Aarav Sharma', 'aarav@example.com', '9876543211', 31998.00, 'CARD', 'Paid', 'Completed'),
(3, 'WL-912384', 3, 'Package', 'Kashmir Paradise & Dal Lake Houseboat', 'Kashmir', '2026-10-25', 2, 'Rahul Verma', 'rahul@example.com', '9876543212', 39998.00, 'UPI', 'Paid', 'Confirmed'),
(4, 'WL-912383', 4, 'Hotel', 'Heritage Haveli Palace', 'Udaipur', '2026-11-05', 2, 'Pooja Iyer', 'pooja@example.com', '9876543213', 10998.00, 'CARD', 'Paid', 'Confirmed'),
(5, 'WL-512903', 2, 'Flight', 'IndiGo (6E-2041) DEL to GOI', 'Goa', '2026-07-12', 1, 'Aarav Sharma', 'aarav@example.com', '9876543211', 4899.00, 'NETBANKING', 'Refunded', 'Cancelled');

-- ----------------------------------------------------------------------------
-- 13. PAYMENTS TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE `payments` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `booking_id` INT NOT NULL,
  `transaction_reference` VARCHAR(100) NOT NULL UNIQUE,
  `payment_method` VARCHAR(50) NOT NULL,
  `amount` DECIMAL(10,2) NOT NULL,
  `payment_status` VARCHAR(50) DEFAULT 'Success',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`booking_id`) REFERENCES `bookings`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `payments` (`booking_id`, `transaction_reference`, `payment_method`, `amount`, `payment_status`) VALUES
(1, 'TXN-984210-WL', 'UPI', 9998.00, 'Success'),
(2, 'TXN-629104-WL', 'Credit Card', 31998.00, 'Success'),
(3, 'TXN-912384-WL', 'UPI', 39998.00, 'Success');

-- ----------------------------------------------------------------------------
-- 14. WISHLIST TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE `wishlist` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `user_id` INT NOT NULL,
  `item_type` ENUM('Hotel', 'Package', 'Destination') NOT NULL,
  `item_id` INT NOT NULL,
  `title` VARCHAR(200) NOT NULL,
  `image` VARCHAR(500) DEFAULT NULL,
  `price` DECIMAL(10,2) DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE,
  INDEX `idx_wishlist_user` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `wishlist` (`user_id`, `item_type`, `item_id`, `title`, `image`, `price`) VALUES
(2, 'Hotel', 1, 'The Grand Azure Resort & Spa', 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80', 4999.00),
(2, 'Package', 3, 'Kashmir Paradise & Dal Lake Houseboat', 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=800&q=80', 19999.00);

-- ----------------------------------------------------------------------------
-- 15. REVIEWS TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE `reviews` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `user_id` INT DEFAULT NULL,
  `hotel_id` INT DEFAULT NULL,
  `package_id` INT DEFAULT NULL,
  `reviewer_name` VARCHAR(100) NOT NULL,
  `rating` INT NOT NULL DEFAULT 5,
  `comment` TEXT NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE SET NULL,
  FOREIGN KEY (`hotel_id`) REFERENCES `hotels`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`package_id`) REFERENCES `holiday_packages`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `reviews` (`user_id`, `hotel_id`, `reviewer_name`, `rating`, `comment`) VALUES
(2, 1, 'Aarav Sharma', 5, 'Spectacular infinity pool and beach views! The seafood was fresh and staff hospitable.'),
(3, 1, 'Pooja Iyer', 5, 'The private beach access and sunset infinity pool were unbelievable! The buffet breakfast spread was delicious.');

INSERT INTO `reviews` (`user_id`, `package_id`, `reviewer_name`, `rating`, `comment`) VALUES
(2, 2, 'Aarav Sharma', 5, 'Solang valley paragliding was breathtaking. Perfectly organized hotel and transfers by WandarLust team.');

-- ============================================================================
-- End of wandarlust.sql
-- ============================================================================
