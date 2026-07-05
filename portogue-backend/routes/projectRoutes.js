const express = require('express');
const projectController = require('../controller/projectController');
const asyncHandler = require('../utils/asyncHandler');
const { requireAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/public', asyncHandler(projectController.publicList));
router.get('/admin', requireAdmin, asyncHandler(projectController.adminList));
router.post('/admin', requireAdmin, asyncHandler(projectController.create));
router.put('/admin/:id', requireAdmin, asyncHandler(projectController.update));
router.delete('/admin/:id', requireAdmin, asyncHandler(projectController.remove));

module.exports = router;
