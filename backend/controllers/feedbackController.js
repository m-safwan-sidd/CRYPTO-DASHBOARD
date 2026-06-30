const Feedback = require('../models/Feedback');
const asyncHandler = require('../utils/asyncHandler');

/**
 * @desc    Submit feedback / contact form
 * @route   POST /api/feedback
 * @access  Public
 */
exports.submitFeedback = asyncHandler(async (req, res) => {
  const { name, email, subject, message, category } = req.body;

  const feedback = await Feedback.create({
    user: req.user?._id || null,
    name,
    email,
    subject,
    message,
    category: category || 'general',
  });

  res.status(201).json({
    success: true,
    message: 'Your message has been received. We\'ll get back to you shortly!',
    id: feedback._id,
  });
});
