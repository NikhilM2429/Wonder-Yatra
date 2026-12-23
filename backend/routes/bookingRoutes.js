const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');
const { verifyToken, isAdmin } = require('../middleware/auth');

// Public/User booking creation & retrieval
router.post('/', bookingController.createBooking);
router.get('/my-trips', bookingController.getMyBookings);
router.post('/cancel/:id', bookingController.cancelBooking);

// Admin booking routes
router.get('/', verifyToken, isAdmin, bookingController.getAllBookings);
router.patch('/:id/status', verifyToken, isAdmin, bookingController.updateBookingStatus);

module.exports = router;
