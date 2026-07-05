const express = require('express');
const authController = require('../controller/authController');
const asyncHandler = require('../utils/asyncHandler');
const { requireAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/login', asyncHandler(authController.login));
router.get('/me', requireAdmin, asyncHandler(authController.me));

module.exports = router;
