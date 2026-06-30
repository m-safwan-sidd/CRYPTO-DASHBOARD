const Alert = require('../models/Alert');
const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/ErrorResponse');

/**
 * @desc    Get user alerts
 * @route   GET /api/alerts
 * @access  Private
 */
exports.getAlerts = asyncHandler(async (req, res) => {
  const alerts = await Alert.find({ user: req.user.id }).sort('-createdAt');
  res.status(200).json({ success: true, count: alerts.length, alerts });
});

/**
 * @desc    Create alert
 * @route   POST /api/alerts
 * @access  Private
 */
exports.createAlert = asyncHandler(async (req, res, next) => {
  const { coinId, coinSymbol, coinName, type, targetPrice, currency, notifyVia } = req.body;

  // Max 20 alerts per user
  const count = await Alert.countDocuments({ user: req.user.id, isActive: true });
  if (count >= 20) {
    return next(new ErrorResponse('Maximum 20 active alerts allowed', 400));
  }

  const alert = await Alert.create({
    user: req.user.id,
    coinId,
    coinSymbol,
    coinName,
    type,
    targetPrice,
    currency: currency || 'USD',
    notifyVia,
  });

  res.status(201).json({ success: true, message: 'Alert created', alert });
});

/**
 * @desc    Delete alert
 * @route   DELETE /api/alerts/:id
 * @access  Private
 */
exports.deleteAlert = asyncHandler(async (req, res, next) => {
  const alert = await Alert.findOne({ _id: req.params.id, user: req.user.id });
  if (!alert) return next(new ErrorResponse('Alert not found', 404));

  await alert.deleteOne();
  res.status(200).json({ success: true, message: 'Alert deleted' });
});

/**
 * @desc    Toggle alert active status
 * @route   PATCH /api/alerts/:id/toggle
 * @access  Private
 */
exports.toggleAlert = asyncHandler(async (req, res, next) => {
  const alert = await Alert.findOne({ _id: req.params.id, user: req.user.id });
  if (!alert) return next(new ErrorResponse('Alert not found', 404));

  alert.isActive = !alert.isActive;
  await alert.save();

  res.status(200).json({ success: true, message: `Alert ${alert.isActive ? 'enabled' : 'disabled'}`, alert });
});
