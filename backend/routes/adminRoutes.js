const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { verifyToken, isAdmin } = require('../middleware/auth');

router.get('/stats', adminController.getStats);
router.get('/users', verifyToken, isAdmin, adminController.getAllUsers);
router.delete('/users/:id', verifyToken, isAdmin, adminController.deleteUser);

module.exports = router;
