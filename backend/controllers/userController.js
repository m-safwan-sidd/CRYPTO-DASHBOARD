const User = require('../models/User');
const Portfolio = require('../models/Portfolio');
const Watchlist = require('../models/Watchlist');
const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/ErrorResponse');
const path = require('path');
const fs = require('fs');

/**
 * @desc    Get user profile
 * @route   GET /api/users/profile
 * @access  Private
 */
exports.getProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id);
  res.status(200).json({ success: true, user });
});

/**
 * @desc    Update user profile
 * @route   PUT /api/users/profile
 * @access  Private
 */
exports.updateProfile = asyncHandler(async (req, res, next) => {
  const { username, email } = req.body;

  // Check if username/email taken by another user
  if (username || email) {
    const query = [];
    if (username) query.push({ username });
    if (email) query.push({ email });

    const existing = await User.findOne({
      $or: query,
      _id: { $ne: req.user.id },
    });

    if (existing) {
      const field = existing.email === email ? 'Email' : 'Username';
      return next(new ErrorResponse(`${field} already in use`, 400));
    }
  }

  const fieldsToUpdate = {};
  if (username) fieldsToUpdate.username = username;
  if (email) fieldsToUpdate.email = email;

  const user = await User.findByIdAndUpdate(req.user.id, fieldsToUpdate, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({ success: true, message: 'Profile updated', user });
});

/**
 * @desc    Upload avatar
 * @route   POST /api/users/avatar
 * @access  Private
 */
exports.uploadAvatar = asyncHandler(async (req, res, next) => {
  if (!req.file) {
    return next(new ErrorResponse('Please upload a file', 400));
  }

  // Delete old avatar
  const user = await User.findById(req.user.id);
  if (user.avatar && user.avatar.startsWith('/uploads')) {
    const oldPath = path.join(__dirname, '..', user.avatar);
    if (fs.existsSync(oldPath)) {
      fs.unlinkSync(oldPath);
    }
  }

  const avatarUrl = `/uploads/avatars/${req.file.filename}`;
  const updatedUser = await User.findByIdAndUpdate(
    req.user.id,
    { avatar: avatarUrl },
    { new: true }
  );

  res.status(200).json({ success: true, message: 'Avatar updated', avatar: avatarUrl, user: updatedUser });
});

/**
 * @desc    Update preferences
 * @route   PUT /api/users/preferences
 * @access  Private
 */
exports.updatePreferences = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.user.id,
    { $set: { preferences: { ...req.body } } },
    { new: true, runValidators: true }
  );

  res.status(200).json({ success: true, message: 'Preferences updated', preferences: user.preferences });
});

/**
 * @desc    Delete account
 * @route   DELETE /api/users/account
 * @access  Private
 */
exports.deleteAccount = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.user.id).select('+password');

  if (!req.body.password) {
    return next(new ErrorResponse('Please provide your password to confirm', 400));
  }

  const isMatch = await user.matchPassword(req.body.password);
  if (!isMatch) {
    return next(new ErrorResponse('Password is incorrect', 401));
  }

  // Delete related data
  await Promise.all([
    Portfolio.deleteOne({ user: req.user.id }),
    Watchlist.deleteOne({ user: req.user.id }),
    User.findByIdAndDelete(req.user.id),
  ]);

  res.cookie('token', 'none', { expires: new Date(Date.now() + 10 * 1000), httpOnly: true });
  res.status(200).json({ success: true, message: 'Account deleted successfully' });
});

/**
 * @desc    Get all users (Admin)
 * @route   GET /api/users
 * @access  Admin
 */
exports.getAllUsers = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip = (page - 1) * limit;

  const [users, total] = await Promise.all([
    User.find().select('-password').sort('-createdAt').skip(skip).limit(limit),
    User.countDocuments(),
  ]);

  res.status(200).json({
    success: true,
    count: users.length,
    total,
    totalPages: Math.ceil(total / limit),
    currentPage: page,
    users,
  });
});

/**
 * @desc    Toggle user active status (Admin)
 * @route   PATCH /api/users/:id/toggle
 * @access  Admin
 */
exports.toggleUserStatus = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.params.id);
  if (!user) return next(new ErrorResponse('User not found', 404));
  if (user.role === 'admin') return next(new ErrorResponse('Cannot deactivate admin accounts', 403));

  user.isActive = !user.isActive;
  await user.save({ validateBeforeSave: false });

  res.status(200).json({
    success: true,
    message: `User ${user.isActive ? 'activated' : 'deactivated'}`,
    isActive: user.isActive,
  });
});
