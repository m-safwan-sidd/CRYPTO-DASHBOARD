const express = require('express');
const router = express.Router();
const { getDashboardStats, getAllFeedback, updateFeedback, getSystemOverview } = require('../controllers/adminController');
const { protect, authorize } = require('../middlewares/auth');

router.use(protect, authorize('admin'));

router.get('/stats', getDashboardStats);
router.get('/feedback', getAllFeedback);
router.patch('/feedback/:id', updateFeedback);
router.get('/system', getSystemOverview);

module.exports = router;
