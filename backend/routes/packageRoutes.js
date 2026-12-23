const express = require('express');
const router = express.Router();
const packageController = require('../controllers/packageController');
const { verifyToken, isAdmin } = require('../middleware/auth');

// Public routes
router.get('/', packageController.getAllPackages);
router.get('/:id', packageController.getPackageById);

// Admin protected routes
router.post('/', verifyToken, isAdmin, packageController.createPackage);
router.put('/:id', verifyToken, isAdmin, packageController.updatePackage);
router.delete('/:id', verifyToken, isAdmin, packageController.deletePackage);

module.exports = router;
