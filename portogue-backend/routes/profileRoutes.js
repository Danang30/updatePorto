const express = require('express');
const profileController = require('../controller/profileController');
const asyncHandler = require('../utils/asyncHandler');
const { requireAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', asyncHandler(profileController.getProfile));
router.put('/admin', requireAdmin, asyncHandler(profileController.updateProfile));

module.exports = router;
