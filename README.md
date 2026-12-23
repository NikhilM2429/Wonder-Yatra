# WandarYatra – Planning for You
> **“Planning for You, Memories for Life.”**

A full-featured, professional, responsive travel booking platform modeled after industry leaders like MakeMyTrip. Built for seamless booking of **Flights, Luxury Hotels, Holiday Packages, IRCTC Trains, Intercity Buses, and Cabs** with a modern UI, authenticated customer portal, and an Admin Management Dashboard.

---

## 📸 Project Architecture & Tech Stack

| Layer | Technologies Used |
|---|---|
| **Frontend** | HTML5, CSS3, JavaScript (ES6+), Bootstrap 5.3, Font Awesome 6, Poppins Typography |
| **Backend** | Node.js, Express.js REST APIs, CORS, JSON Web Tokens (JWT), Bcrypt.js |
| **Database** | MySQL (compatible with MySQL Workbench, XAMPP, and native MySQL 5.7 / 8.0+) |
| **Security** | 256-bit BCrypt password hashing, JWT bearer authorization, role-based admin guards |
| **IDE / Tools**| VS Code, npm, Git |

---

## 🗂️ Project Directory Structure

```text
WandarLust/
│
├── frontend/                     # Complete Client-Side Application
│   ├── index.html                # Premium Homepage (Hero Slider, Search Box, Offers, Stays)
│   ├── flights.html              # Flight search & filtering with airline filters
│   ├── hotels.html               # Hotel listings with city, price, and facility filters
│   ├── packages.html             # Holiday packages with duration and pricing filters
│   ├── trains.html               # Train reservations with real-time class availability
│   ├── buses.html                # Intercity AC Volvo & Sleeper bus listings
│   ├── cabs.html                 # City and outstation cabs with car categories
│   ├── hotel-details.html        # Hotel photo gallery, amenities, and room selections
│   ├── package-details.html      # Day-by-day itinerary timeline and inclusions
│   ├── booking.html              # Lead passenger info, GST computation, coupon vouchers
│   ├── payment.html              # Multi-option payment UI (UPI, Card, NetBanking, COD) & E-Ticket
│   ├── my-trips.html             # Customer dashboard (Upcoming, Completed, Cancelled trips)
│   ├── wishlist.html             # Saved favorite hotels & vacation packages
│   ├── login.html                # Auth login with demo account auto-fill buttons
│   ├── register.html             # Customer registration with real-time field validation
│   ├── admin/                    # Complete Administrator Management Portal
│   │   ├── index.html            # Admin dashboard with KPI metrics & recent bookings
│   │   ├── hotels.html           # Add, edit, delete, and view hotels
│   │   ├── packages.html         # Add, edit, delete, and view holiday tour packages
│   │   ├── bookings.html         # View all reservations and update live booking statuses
│   │   ├── users.html            # Manage registered user accounts
│   │   └── reviews.html          # Moderate and delete customer feedback
│   ├── css/
│   │   ├── style.css             # Main styling, responsive overrides, color variables
│   │   └── admin.css             # Dedicated admin layout, sidebar & data tables
│   ├── js/
│   │   ├── api.js                # Central API client with smart fallback simulator
│   │   ├── auth.js               # JWT session management & dynamic navbar user state
│   │   ├── main.js               # Toast alerts, currency formatter (₹), wishlist toggles
│   │   ├── slider.js             # Hero auto-slider (4.5s rotation, touch swipe support)
│   │   ├── search-tabs.js        # Tab switcher for 6 booking categories
│   │   ├── booking.js            # Traveler details form & dynamic pricing calculator
│   │   ├── payment.js            # Payment methods simulator & printable ticket voucher
│   │   ├── trips.js              # Booking cancellation and voucher view modals
│   │   ├── wishlist.js           # Wishlist listing and quick-action triggers
│   │   └── admin.js              # Admin KPI analytics & CRUD operations
│   └── images/                   # Travel asset references
│
├── backend/                      # Node.js + Express.js REST API
│   ├── server.js                 # Express server configuration & static file serving
│   ├── package.json              # Backend dependencies and startup scripts
│   ├── .env                      # Database credentials and JWT secrets
│   ├── config/
│   │   └── db.js                 # MySQL2 connection pool with auto-recovery logging
│   ├── controllers/
│   │   ├── authController.js     # User registration, login, and JWT issuance
│   │   ├── hotelController.js    # Hotel CRUD and filter queries
│   │   ├── packageController.js  # Holiday package CRUD and itinerary queries
│   │   ├── travelController.js   # Flights, trains, buses, cabs, destinations
│   │   ├── bookingController.js  # Order placement, cancellation, status updates
│   │   ├── wishlistController.js # Wishlist storage
│   │   ├── reviewController.js   # Customer reviews & moderation
│   │   └── adminController.js    # Dashboard analytics and user management
│   ├── models/
│   │   ├── User.js               # User SQL data model
│   │   ├── Hotel.js              # Hotel SQL data model
│   │   ├── Package.js            # Package SQL data model
│   │   └── Booking.js            # Booking SQL data model
│   ├── routes/
│   │   ├── userRoutes.js         # /api/users
│   │   ├── hotelRoutes.js        # /api/hotels
│   │   ├── packageRoutes.js      # /api/packages
│   │   ├── travelRoutes.js       # /api/destinations, flights, trains, buses, cabs
│   │   ├── bookingRoutes.js      # /api/bookings
│   │   ├── wishlistRoutes.js     # /api/wishlist
│   │   ├── reviewRoutes.js       # /api/reviews
│   │   └── adminRoutes.js        # /api/admin
│   ├── middleware/
│   │   └── auth.js               # JWT verification & admin role check middleware
│   └── utils/
│       └── helpers.js            # Price computation and PNR generators
│
├── database/
│   └── wandarlust.sql            # Complete database schema and demo records
│
└── README.md                     # Setup, run, and evaluation manual
```

---

## 🚀 Step-by-Step Setup Instructions

### 1. Create the MySQL Database
You can use **MySQL Workbench**, **XAMPP / phpMyAdmin**, or the **MySQL Command Line Client**:
1. Open MySQL Workbench or your MySQL terminal.
2. Connect to your local MySQL server (default host: `localhost`, default port: `3306`).
3. Run the following command or execute it from the query tab:
   ```sql
   CREATE DATABASE IF NOT EXISTS wandarlust_db;
   ```

### 2. Import `wandarlust.sql`
- **Using MySQL Workbench:**
  1. Open MySQL Workbench and connect to your instance.
  2. Click on **Server** in the top menu ➔ **Data Import**.
  3. Select **Import from Self-Contained File** and browse to:
     `database/wandarlust.sql`
  4. Select **Default Target Schema** as `wandarlust_db`.
  5. Click **Start Import**.
- **Using MySQL Command Line:**
  ```bash
  mysql -u root -p wandarlust_db < database/wandarlust.sql
  ```
- **Using XAMPP phpMyAdmin:**
  1. Open `http://localhost/phpmyadmin`.
  2. Create a database named `wandarlust_db`.
  3. Click **Import**, select `database/wandarlust.sql`, and click **Import**.

### 3. Configure Database Credentials
Open `backend/.env` in VS Code and adjust your MySQL credentials if needed:
```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=wandarlust_db
DB_PORT=3306
JWT_SECRET=wandarlust_jwt_secret_key_2026_super_secure
```
*(Note: If using XAMPP MySQL, the default password is blank `DB_PASSWORD=`)*.

### 4. Install Node.js Backend Packages
Open a terminal in VS Code and navigate into the `backend` folder:
```bash
cd backend
npm install
```

### 5. Start the Node.js Server
From the `backend` folder, run:
```bash
npm start
```
You will see the console banner:
```text
===============================================================
 WandarLust Server is active & running!
 Web App URL:      http://localhost:5000
 REST API Base:    http://localhost:5000/api
 Admin Dashboard:  http://localhost:5000/admin/index.html
===============================================================
```

### 6. Open the Frontend
- **Option A (Full Integrated App via Express):**
  Open your web browser and visit:
  👉 **`http://localhost:5000`**
- **Option B (VS Code Live Server or File Mode):**
  Right-click `frontend/index.html` in VS Code and click **Open with Live Server** or double click `index.html`.
  *Note:* The frontend has smart fallback handlers built into `js/api.js`, so even if MySQL is initializing, the entire UI and booking flow works seamlessly!

### 7. How to Login
#### Demo Accounts (Pre-configured with One-Click Fillers on `login.html`):
- **Admin Login:**
  - **Email:** `admin@wandarlust.com`
  - **Password:** `Admin@123`
  - **Role:** Administrator (Access to Admin Dashboard at `/admin/index.html`, hotel CRUD, package CRUD, booking status changes, and user management).
- **Traveler Login:**
  - **Email:** `aarav@example.com`
  - **Password:** `Traveler@123`
  - **Role:** Customer (Access to My Trips, Wishlist, personal bookings, and profile).

---

## 🔑 Key Features Demonstrated for Academic Evaluation

1. **MakeMyTrip-inspired Search Tabs**: Real-time JavaScript dynamic tab switcher allowing travelers to search Flights, Hotels, Holidays, Trains, Buses, and Cabs from a single unified widget.
2. **Hero Image Slider**: Full-width auto-rotating carousel (4.5s intervals) featuring high-resolution photography, smooth transition easing, touch gestures for mobile, navigation dots, and dark overlay gradients.
3. **End-to-End Booking & Checkout Stepper**:
   - Item Selection ➔ Lead Traveler Details ➔ Promo Coupon Application (`WANDAR20`, `FIRST500`) ➔ 12% GST & Fee Computation ➔ Payment Method (UPI QR / Card / NetBanking / COD) ➔ Instant Boarding Pass & Confirmation Voucher (`WL-XXXXXX`).
4. **Interactive "My Trips" Portal**: Filter trips by *Upcoming*, *Completed*, or *Cancelled* with real-time cancellation modal and ticket reprint capability.
5. **Saved Wishlist**: Add/remove any hotel or holiday package to wishlist with heart indicators synced across pages.
6. **Administrator Portal**:
   - Executive KPI stat counters (Total Users, Registered Hotels, Tour Packages, Bookings, Revenue).
   - Modal-based CRUD operations for Hotels & Holiday Packages.
   - Live order status update dropdown (Confirmed ➔ Completed ➔ Cancelled).
   - Review moderation & inappropriate comment removal.
7. **Secure Backend**:
   - Passwords never stored in plain text (salted & hashed via `bcryptjs`).
   - Stateless session tokens using `jsonwebtoken` (JWT).
   - Role-based route authorization guards preventing regular users from accessing administrative endpoints.
8. **Responsive Mobile-First UI**: Fully adaptable on Desktop, Laptop, iPad/Tablet, and Smartphone viewports using Bootstrap 5 grid and CSS media queries.

---

## 📝 REST API Reference

| Endpoint | Method | Access | Description |
|---|---|---|---|
| `/api/users/register` | `POST` | Public | Register new customer account |
| `/api/users/login` | `POST` | Public | Authenticate user & issue JWT |
| `/api/users/profile` | `GET` | Protected | Get logged-in user profile |
| `/api/destinations` | `GET` | Public | List popular destinations |
| `/api/hotels` | `GET` | Public | Search & filter hotel listings |
| `/api/hotels/:id` | `GET` | Public | Get hotel details & room types |
| `/api/hotels` | `POST` | Admin | Add new hotel property |
| `/api/hotels/:id` | `PUT` | Admin | Update existing hotel |
| `/api/hotels/:id` | `DELETE` | Admin | Delete hotel property |
| `/api/packages` | `GET` | Public | List holiday packages |
| `/api/packages/:id` | `GET` | Public | Get package itinerary & inclusions |
| `/api/packages` | `POST` | Admin | Add new holiday package |
| `/api/flights` | `GET` | Public | Search flights |
| `/api/trains` | `GET` | Public | Search trains with seat availability |
| `/api/buses` | `GET` | Public | Search intercity buses |
| `/api/cabs` | `GET` | Public | Search cabs & outstation fares |
| `/api/bookings` | `POST` | Public | Place confirmed booking |
| `/api/bookings/my-trips` | `GET` | Protected | Retrieve traveler bookings |
| `/api/bookings/cancel/:id` | `POST`| Protected | Cancel booking & issue refund |
| `/api/admin/stats` | `GET` | Admin | Fetch system analytics & revenue |

---

&copy; 2026 **WandarLust Technologies Inc.** — *“Planning for You, Memories for Life.”*
