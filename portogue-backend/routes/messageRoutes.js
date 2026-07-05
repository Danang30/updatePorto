const express = require('express');
const messageController = require('../controller/messageController');
const asyncHandler = require('../utils/asyncHandler');
const { requireAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', asyncHandler(messageController.create));
router.get('/admin', requireAdmin, asyncHandler(messageController.adminList));
router.patch('/admin/:id/status', requireAdmin, asyncHandler(messageController.mark));
router.delete('/admin/:id', requireAdmin, asyncHandler(messageController.remove));

module.exports = router;
