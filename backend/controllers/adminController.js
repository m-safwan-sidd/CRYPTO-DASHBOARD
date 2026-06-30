const User = require('../models/User');
const Portfolio = require('../models/Portfolio');
const Feedback = require('../models/Feedback');
const Alert = require('../models/Alert');
const asyncHandler = require('../utils/asyncHandler');

/**
 * @desc    Get admin dashboard stats
 * @route   GET /api/admin/stats
 * @access  Admin
 */
exports.getDashboardStats = asyncHandler(async (req, res) => {
  const [
    totalUsers,
    activeUsers,
    totalAlerts,
    totalFeedback,
    unreadFeedback,
    recentUsers,
    newUsersThisMonth,
  ] = await Promise.all([
    User.countDocuments(),
    User.countDocuments({ isActive: true }),
    Alert.countDocuments({ isActive: true }),
    Feedback.countDocuments(),
    Feedback.countDocuments({ isRead: false }),
    User.find().select('username email role isActive createdAt lastLogin').sort('-createdAt').limit(5),
    User.countDocuments({
      createdAt: {
        $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
      },
    }),
  ]);

  res.status(200).json({
    success: true,
    stats: {
      totalUsers,
      activeUsers,
      inactiveUsers: totalUsers - activeUsers,
      totalAlerts,
      totalFeedback,
      unreadFeedback,
      newUsersThisMonth,
    },
    recentUsers,
  });
});

/**
 * @desc    Get all feedback (Admin)
 * @route   GET /api/admin/feedback
 * @access  Admin
 */
exports.getAllFeedback = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip = (page - 1) * limit;
  const { status, category } = req.query;

  const filter = {};
  if (status) filter.status = status;
  if (category) filter.category = category;

  const [feedback, total] = await Promise.all([
    Feedback.find(filter)
      .populate('user', 'username email avatar')
      .sort('-createdAt')
      .skip(skip)
      .limit(limit),
    Feedback.countDocuments(filter),
  ]);

  res.status(200).json({
    success: true,
    count: feedback.length,
    total,
    totalPages: Math.ceil(total / limit),
    currentPage: page,
    feedback,
  });
});

/**
 * @desc    Update feedback status (Admin)
 * @route   PATCH /api/admin/feedback/:id
 * @access  Admin
 */
exports.updateFeedback = asyncHandler(async (req, res, next) => {
  const feedback = await Feedback.findByIdAndUpdate(
    req.params.id,
    { ...req.body, isRead: true },
    { new: true }
  );

  if (!feedback) {
    return res.status(404).json({ success: false, message: 'Feedback not found' });
  }

  res.status(200).json({ success: true, feedback });
});

/**
 * @desc    Get system logs overview (Admin)
 * @route   GET /api/admin/logs
 * @access  Admin
 */
exports.getSystemOverview = asyncHandler(async (req, res) => {
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

  const userGrowth = await User.aggregate([
    { $match: { createdAt: { $gte: thirtyDaysAgo } } },
    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
        count: { $sum: 1 },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  res.status(200).json({
    success: true,
    userGrowth,
    serverTime: new Date().toISOString(),
    nodeVersion: process.version,
    uptime: process.uptime(),
    memoryUsage: process.memoryUsage(),
  });
});
