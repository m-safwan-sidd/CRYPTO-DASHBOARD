const newsService = require('../services/newsService');
const asyncHandler = require('../utils/asyncHandler');

/**
 * @desc    Get crypto news
 * @route   GET /api/news
 * @access  Public
 */
exports.getNews = asyncHandler(async (req, res) => {
  const { category, limit = 20, page = 1, q = '' } = req.query;
  const data = await newsService.getCryptoNews({
    category,
    limit: Math.min(parseInt(limit), 50),
    page: parseInt(page),
    q,
  });
  res.status(200).json({ success: true, ...data });
});
