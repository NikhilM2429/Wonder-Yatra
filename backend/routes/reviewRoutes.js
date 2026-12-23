const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/reviewController');
const { verifyToken, isAdmin } = require('../middleware/auth');

router.get('/', reviewController.getReviews);
router.post('/', reviewController.addReview);
router.delete('/:id', verifyToken, isAdmin, reviewController.deleteReview);

module.exports = router;
