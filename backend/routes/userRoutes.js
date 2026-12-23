const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const adminController = require('../controllers/adminController');
const { verifyToken, isAdmin } = require('../middleware/auth');

// Public routes
router.post('/register', authController.register);
router.post('/login', authController.login);

// Protected user routes
router.get('/profile', verifyToken, authController.getProfile);

// Admin user management routes
router.get('/', verifyToken, isAdmin, adminController.getAllUsers);
router.delete('/:id', verifyToken, isAdmin, adminController.deleteUser);

module.exports = router;
