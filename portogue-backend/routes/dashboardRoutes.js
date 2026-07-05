const express = require('express');
const dashboardController = require('../controller/dashboardController');
const asyncHandler = require('../utils/asyncHandler');
const { requireAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/stats', requireAdmin, asyncHandler(dashboardController.stats));

module.exports = router;
