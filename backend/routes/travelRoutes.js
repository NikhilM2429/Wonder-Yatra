const express = require('express');
const router = express.Router();
const travelController = require('../controllers/travelController');

// Destinations
router.get('/destinations', travelController.getDestinations);

// Flights
router.get('/flights', travelController.getFlights);
router.get('/flights/search', travelController.getFlights);

// Trains
router.get('/trains', travelController.getTrains);
router.get('/trains/search', travelController.getTrains);

// Buses
router.get('/buses', travelController.getBuses);
router.get('/buses/search', travelController.getBuses);

// Cabs
router.get('/cabs', travelController.getCabs);
router.get('/cabs/search', travelController.getCabs);

module.exports = router;
